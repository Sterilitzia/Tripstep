import os
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

from backend.access import COOKIE
from backend.app import app


class AccessCodeTest(unittest.TestCase):
    def test_off_without_code(self):
        with patch.dict(os.environ, {'TRIPSTEP_ACCESS_CODE': ''}):
            self.assertEqual(TestClient(app).get('/api/health').status_code, 200)

    def test_code_required_then_remembered(self):
        with patch.dict(os.environ, {'TRIPSTEP_ACCESS_CODE': 'panda42'}), patch('backend.access.asyncio.sleep'):
            client = TestClient(app)
            self.assertEqual(client.get('/api/health').status_code, 401)
            page = client.get('/welcome.html')
            self.assertEqual(page.status_code, 401)
            self.assertIn('name="code"', page.text)
            self.assertEqual(client.get('/assets/favicon.svg').status_code, 200)
            wrong = client.post('/access', data={'code': 'nope', 'next': '/welcome.html'}, follow_redirects=False)
            self.assertEqual(wrong.status_code, 401)
            self.assertNotIn(COOKIE, client.cookies)
            right = client.post('/access', data={'code': 'panda42', 'next': '/welcome.html'}, follow_redirects=False)
            self.assertEqual(right.status_code, 303)
            self.assertEqual(right.headers['location'], '/welcome.html')
            self.assertEqual(client.get('/api/health').status_code, 200)
            self.assertEqual(client.get('/welcome.html').status_code, 200)

    def test_no_redirect_off_site(self):
        with patch.dict(os.environ, {'TRIPSTEP_ACCESS_CODE': 'panda42'}):
            r = TestClient(app).post('/access', data={'code': 'panda42', 'next': '//evil.example'}, follow_redirects=False)
            self.assertEqual(r.headers['location'], '/')


if __name__ == '__main__':
    unittest.main()
