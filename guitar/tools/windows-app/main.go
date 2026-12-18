// ManicRulesGuitar for Windows: the whole site (Beta, Original and Theta with its Beta menu and 3D instruments)
// served on this computer only, at http://127.0.0.1:8642/. Produced by Jack Orville Rose Jr.
package main

import (
	"embed"
	"io/fs"
	"mime"
	"net"
	"net/http"
	"strings"
)

//go:embed all:site
var content embed.FS

const addr = "127.0.0.1:8642"

func main() {
	mime.AddExtensionType(".js", "text/javascript")
	mime.AddExtensionType(".mjs", "text/javascript")
	mime.AddExtensionType(".webmanifest", "application/manifest+json")
	mime.AddExtensionType(".woff", "font/woff")
	site, _ := fs.Sub(content, "site")
	files := http.FileServer(http.FS(site))
	h := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !strings.HasPrefix(r.Host, "127.0.0.1") && !strings.HasPrefix(r.Host, "localhost") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		if strings.HasSuffix(r.URL.Path, "/index.html") {
			// serve the folder's page directly so ?stack=1 / ?theta=1 survive (no redirect)
			r.URL.Path = strings.TrimSuffix(r.URL.Path, "index.html")
		}
		w.Header().Set("Cache-Control", "no-cache")
		files.ServeHTTP(w, r)
	})
	ln, err := net.Listen("tcp", addr)
	if err != nil {
		// already running: just open the app again
		open("http://" + addr + "/")
		return
	}
	go http.Serve(ln, h)
	open("http://" + addr + "/")
	msg("ManicRulesGuitar is running on this computer at\nhttp://127.0.0.1:8642/\n\nBeta:  http://127.0.0.1:8642/beta/\nTheta (3D, with the Beta menu):  http://127.0.0.1:8642/theta/\n\nClick OK to stop the app.\n\nProduced by Jack Orville Rose Jr.", "ManicRulesGuitar 1.0", 0x40)
}
