Public Class IndexPages

    Public Enum GatePass_Modules
        Desktop
        Mobile
        AdminModules
    End Enum

    Public Shared Function GetIndexPage(ByVal PageModule As GatePass_Modules) As String
        Dim ret As String = ""

        Select Case PageModule
            Case GatePass_Modules.Mobile
                ret = "MainScreen.aspx"
            Case GatePass_Modules.Desktop
                ret = "login.aspx"
                'Case GatePass_Modules.AdminModules
                '    ret = "admin.aspx"
        End Select

        Return ret

    End Function

End Class