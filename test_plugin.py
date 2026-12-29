"""Offline checks: never use real credentials, HID hardware or the network."""
import sys, types, tempfile, unittest, os, logging, asyncio
from unittest.mock import patch
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent/'decky-ai-assistant'))
sys.modules['decky']=types.SimpleNamespace(logger=logging.getLogger())
import main

class Tests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        folder=tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        base=Path(folder.name)
        self.calls=[]
        self.ps=''
        async def fake(*args,**kwargs):
            self.calls.append(args)
            if '-U' in args: return self.ps
            if 'pair' in args: return '{"pairingCode":"TEST-QR","manualPairingCode":"TEST-ONLY"}'
            if 'models' in args: return 'gemini-test-medium Test'
            if 'status' in args: return 'Daemon status: inactive'
            return 'ok'
        mock=patch.multiple(main,HOME=base,ROOT=base,TASK=base/'tasks',MARK=base/'remote.json',READY_WAIT=.1,run=fake,cli=lambda x:x)
        mock.start()
        self.addCleanup(mock.stop)
        self.p=main.Plugin()
        with patch.object(os,'getuid',return_value=1000):
            await self.p._main()
        async def signed(k): return True
        self.p._check=signed

    async def test_buttons(self):
        for k,(i,mask) in main.KEYS.items():
            b=bytearray(64)
            b[:3]=bytes([1,0,9])
            b[i]=mask
            for j in main.KEYS:
                self.assertEqual(main.pressed(b,[j]),k==j)
                if k!=j:self.assertFalse(main.pressed(b,[j,k]))

    async def test_providers(self):
        for k in main.CHECK:
            await self.p.action('provider',k)
            self.p.text='안녕'
            await self.p._ask(False)
            self.assertEqual(self.calls[-1][0],k)
            self.assertEqual(self.p.answer,'ok')
            self.assertNotIn('--dangerously-skip-permissions',self.calls[-1])
        await self.p.action('provider','unexpected')
        self.assertEqual(self.p.provider,'gemini')

    async def test_pair_off(self):
        self.assertFalse(self.p.remote)
        await self.p._pair()
        self.assertEqual((await self.p.state())['code'],'TEST-ONLY')
        self.assertEqual((await self.p.state())['qr'],'TEST-QR')
        self.assertTrue(main.MARK.exists())
        await self.p._off()
        self.assertFalse(self.p.remote)
        self.assertIn(('codex','remote-control','stop'),self.calls)
        self.assertFalse(main.MARK.exists())
        self.assertFalse((await self.p.state())['code'])

    async def test_google_session(self):
        self.p.provider='gemini'
        await self.p._pair()
        self.assertIn('--session',self.calls[-1])
        await self.p._off()
        self.assertIn(('gemini','remote-control','stop'),self.calls)

    async def test_adopt_and_sweep(self):
        main.MARK.write_text('{"provider":"codex","pid":0}')
        self.ps=' 11 /x/codex app-server --remote-control --listen unix://\n 12 /x/codex app-server daemon pid-update-loop\n'
        await self.p._adopt()
        self.assertTrue(self.p.remote)
        with patch.object(os,'kill') as kill:
            await self.p._sweep()
            kill.assert_not_called()
            self.ps=' 12 /x/codex app-server daemon pid-update-loop\n 13 sh -c codex app-server --remote-control\n'
            await self.p._off()
            self.assertEqual({c.args[0] for c in kill.call_args_list},{12})
        self.assertFalse(self.p.remote)

    async def test_claude_first_use(self):
        with patch.object(main,'claude_ready',return_value=(True,False)): self.p._claude_guide()
        self.assertIn('y/n',self.p.guide)
        self.assertNotIn('신뢰',self.p.guide)

    async def test_claude_session(self):
        class Process:
            pid=1
            stdout=asyncio.StreamReader()
            async def wait(self): return 0
        async def start(*args):
            self.calls.append(args)
            return Process()
        async def end(p): p.stdout.feed_eof()
        with patch.multiple(main,proc=start,end=end,claude_ready=lambda:(True,True)):
            self.p.provider='claude'
            await self.p._pair()
            self.assertIn('session',self.calls[-1])
            await self.p._off()
            await self.p.remote_watch
            self.assertFalse(self.p.remote)

if __name__=='__main__': unittest.main()
