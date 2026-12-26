Option Explicit
Dim shell, fso, root
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
root = fso.GetParentFolderName(WScript.ScriptFullName)
shell.CurrentDirectory = root
On Error Resume Next
shell.Run "pythonw server.py", 0, False
If Err.Number <> 0 Then
  Err.Clear
  shell.Run "pyw -3 server.py", 0, False
  If Err.Number <> 0 Then
    Err.Clear
    shell.Run "python server.py", 0, False
    If Err.Number <> 0 Then
      Err.Clear
      shell.Run "py -3 server.py", 0, False
      If Err.Number <> 0 Then
        Err.Clear
        MsgBox "Python 3 was not found. Install Python 3 and run server.py.", 16, "ChatWhale"
      End If
    End If
  End If
End If
