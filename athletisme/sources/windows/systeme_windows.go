package main

import (
	"os/exec"
	"strconv"
	"syscall"
	"time"
	"unsafe"
)

func message(t string) {
	a, _ := syscall.UTF16PtrFromString(t)
	b, _ := syscall.UTF16PtrFromString("Athlétisme HD")
	syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW").Call(0, uintptr(unsafe.Pointer(a)), uintptr(unsafe.Pointer(b)), 0x10)
}

// Ferme la fenêtre du jeu, d'abord en douceur pour que la progression soit bien enregistrée.
func fermer(pid int) {
	f := func(a ...string) {
		c := exec.Command("taskkill", append(a, "/PID", strconv.Itoa(pid))...)
		c.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
		c.Run()
	}
	f()
	time.Sleep(2500 * time.Millisecond)
	f("/F", "/T")
}
