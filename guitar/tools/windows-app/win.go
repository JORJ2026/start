//go:build windows

package main

import (
	"os/exec"
	"syscall"
	"unsafe"
)

func msg(text, title string, flags uintptr) {
	u := syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW")
	t, _ := syscall.UTF16PtrFromString(text)
	c, _ := syscall.UTF16PtrFromString(title)
	u.Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(c)), flags)
}

func open(url string) { exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start() }
