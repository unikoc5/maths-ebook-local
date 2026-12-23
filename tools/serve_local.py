"""Local static HTTP server with HTTP byte-range (206 Partial Content) support.

Chrome requires Accept-Ranges / 206 responses for HTML5 <video> seeking when
sw.js bypasses localhost.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import re
import sys

RANGE_RE = re.compile(r"^bytes=(\d*)-(\d*)$")
CHUNK = 64 * 1024


class RangeRequestHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Connection", "close")
        super().end_headers()

    def send_head(self):
        self._byte_range = None
        path = self.translate_path(self.path)
        if os.path.isdir(path) or not os.path.isfile(path):
            return super().send_head()

        rng = self.headers.get("Range")
        if not rng:
            return super().send_head()

        m = RANGE_RE.match(rng.strip())
        if not m:
            return super().send_head()

        fsize = os.path.getsize(path)
        s_str, e_str = m.groups()
        if s_str == "" and e_str == "":
            return super().send_head()

        if s_str == "":
            suffix = int(e_str)
            if suffix <= 0:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{fsize}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return None
            start = max(0, fsize - suffix)
            end = fsize - 1
        else:
            start = int(s_str)
            end = int(e_str) if e_str else fsize - 1
            if start >= fsize or end < start:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{fsize}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return None
            end = min(end, fsize - 1)

        try:
            f = open(path, "rb")
        except OSError:
            self.send_error(404, "File not found")
            return None

        length = end - start + 1
        f.seek(start)
        self._byte_range = (start, end)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{fsize}")
        self.send_header("Content-Length", str(length))
        self.send_header("Last-Modified", self.date_time_string(os.fstat(f.fileno()).st_mtime))
        self.end_headers()
        return f

    def copyfile(self, source, outputfile):
        byte_range = getattr(self, "_byte_range", None)
        try:
            if byte_range is None:
                super().copyfile(source, outputfile)
                return
            remaining = byte_range[1] - byte_range[0] + 1
            while remaining > 0:
                buf = source.read(min(CHUNK, remaining))
                if not buf:
                    break
                outputfile.write(buf)
                remaining -= len(buf)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass

    def log_message(self, format, *args):
        pass


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8096
    host = "127.0.0.1"
    server = ThreadingHTTPServer((host, port), RangeRequestHandler)
    server.daemon_threads = True
    print(f"Serving {os.getcwd()} at http://{host}:{port} (Range-enabled)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
