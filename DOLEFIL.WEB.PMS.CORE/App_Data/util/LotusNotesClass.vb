'Imports Microsoft.VisualBasic
'Imports Domino
'Imports System

'Public Class LotusNotesClass
'    Private objNotesSession As Domino.NotesSession
'    Private objNotesDatabase As Domino.NotesDatabase
'    Private objNotesDocument As Domino.NotesDocument
'    Private objNotesRichTextItem As Domino.NotesRichTextItem
'    Private objNotesItem As Domino.NotesItem

'    Public Overridable Sub SendEmailLotusNotes(ByVal pPasswordString As String, _
'                                             ByVal pServerString As String, _
'                                             ByVal pDatabseString As String, _
'                                             ByVal pSendToString As String, _
'                                             ByVal pSubjectString As String, _
'                                             ByVal pBodyString As String, _
'                                             ByVal pAttachFileString As String, _
'                                             ByRef pErrorMessageString As String)

'        Try

'            objNotesSession = New Domino.NotesSession
'            objNotesSession.Initialize(pPasswordString)
'            objNotesDatabase = objNotesSession.GetDatabase(pServerString, pDatabseString)
'            objNotesDocument = objNotesDatabase.CreateDocument()
'            objNotesItem = objNotesDocument.ReplaceItemValue("Form", "Memo")
'            objNotesItem = objNotesDocument.ReplaceItemValue("Subject", pSubjectString)

'            If pAttachFileString.Length > 0 Then
'                objNotesRichTextItem = objNotesDocument.CreateRichTextItem("Body")
'                objNotesRichTextItem.AppendText(pBodyString & Environment.NewLine & Environment.NewLine)
'                objNotesRichTextItem.EmbedObject(Domino.EMBED_TYPE.EMBED_ATTACHMENT, "", pAttachFileString)
'            End If
'            objNotesDocument.Send(False, CType(pSendToString, Object))
'        Catch ex As Exception
'            pErrorMessageString = ex.Message
'        Finally
'            If Not objNotesItem Is Nothing Then
'                objNotesItem = Nothing
'            End If

'            If Not objNotesRichTextItem Is Nothing Then
'                objNotesRichTextItem = Nothing
'            End If
'            If Not objNotesDocument Is Nothing Then
'                objNotesDocument = Nothing
'            End If
'            If Not objNotesDatabase Is Nothing Then
'                objNotesDatabase = Nothing
'            End If
'            If Not objNotesSession Is Nothing Then
'                objNotesSession = Nothing
'            End If
'        End Try

'    End Sub

'    Public Overridable Sub SendEmailLotusNotes(ByVal pPasswordString As String, _
'                                           ByVal pServerString As String, _
'                                           ByVal pDatabseString As String, _
'                                           ByVal pSendToString As String, _
'                                           ByVal pSubjectString As String, _
'                                           ByVal pBodyString As String, _
'                                           ByRef pErrorMessageString As String)

'        Try
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "Method Call" + vbCrLf)

'            objNotesSession = New Domino.NotesSession
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesSession = CreateObject('Notes.NotesSession')" + vbCrLf)

'            objNotesSession.Initialize(pPasswordString)
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesSession.Initialize(pPasswordString" + vbCrLf)

'            objNotesDatabase = objNotesSession.GetDatabase(pServerString, pDatabseString)
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesDatabase = objNotesSession.GetDatabase(pServerString, pDatabseString" + vbCrLf)

'            objNotesDocument = objNotesDatabase.CreateDocument()
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesDocument = objNotesDatabase.CreateDocument(" + vbCrLf)

'            objNotesDocument.ReplaceItemValue("SendTo", pSendToString)
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesDocument.ReplaceItemValue('SendTo', pSendToString" + vbCrLf)

'            objNotesDocument.ReplaceItemValue("Subject", pSubjectString)
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesDocument.ReplaceItemValue('Subject', pSubjectString)" + vbCrLf)

'            objNotesRichTextItem = objNotesDocument.CreateRichTextItem("Body")
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesRichTextItem = objNotesDocument.CreateRichTextItem('Body')" + vbCrLf)

'            objNotesRichTextItem.AppendText(pBodyString)
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesRichTextItem.AppendText(pBodyString" + vbCrLf)

'            objNotesDocument.SaveMessageOnSend = True
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesDocument.SaveMessageOnSend = True" + vbCrLf)

'            objNotesDocument.Send(False)
'            System.IO.File.AppendAllText("c:\eGatePass\mailLog.txt", "objNotesDocument.Send(False)" + vbCrLf)

'        Catch ex As Exception
'            pErrorMessageString = ex.Message
'        Finally
'            If Not objNotesItem Is Nothing Then
'                objNotesItem = Nothing
'            End If

'            If Not objNotesRichTextItem Is Nothing Then
'                objNotesRichTextItem = Nothing
'            End If
'            If Not objNotesDocument Is Nothing Then
'                objNotesDocument = Nothing
'            End If
'            If Not objNotesDatabase Is Nothing Then
'                objNotesDatabase = Nothing
'            End If
'            If Not objNotesSession Is Nothing Then
'                objNotesSession = Nothing
'            End If
'        End Try

'    End Sub

'End Class