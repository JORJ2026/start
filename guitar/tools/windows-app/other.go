//go:build !windows

package main

import "fmt"

func msg(text, title string, flags uintptr) { fmt.Println(title + ": " + text); select {} }

func open(url string) { fmt.Println("open", url) }
