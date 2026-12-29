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
        async def fake(*args,**kwargs):
            self.calls.append(args)
            if 'pair' in args: return '{"manualPairingCode":"TEST-ONLY"}'
            if 'models' in args: return 'gemini-test-medium Test'
            if 'status' in args: return 'Daemon status: inactive'
            return 'ok'
        mock=patch.multiple(main,HOME=base,ROOT=base,TASK=base/'tasks',run=fake,cli=lambda x:x)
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
        await self.p._off()
        self.assertFalse(self.p.remote)
        self.assertEqual(self.calls[-1],('codex','remote-control','stop'))
        self.assertFalse((await self.p.state())['code'])

    async def test_google_session(self):
        self.p.provider='gemini'
        await self.p._pair()
        self.assertIn('--session',self.calls[-1])
        await self.p._off()
        self.assertEqual(self.calls[-1],('gemini','remote-control','stop'))

    async def test_claude_session(self):
        class Process:
            stdout=asyncio.StreamReader()
            async def wait(self): return 0
        async def start(*args):
            self.calls.append(args)
            return Process()
        async def end(p): p.stdout.feed_eof()
        with patch.multiple(main,proc=start,end=end):
            self.p.provider='claude'
            await self.p._pair()
            self.assertIn('session',self.calls[-1])
            await self.p._off()
            await self.p.remote_watch
            self.assertFalse(self.p.remote)

if __name__=='__main__': unittest.main()
