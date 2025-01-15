Public Interface IPageSecurity
    ReadOnly Property ModuleName() As String
    ReadOnly Property IndexPage() As String
End Interface

Public Interface IMasterPageIndex
    ReadOnly Property IndexPage() As String
End Interface

Public Class SecurePage
    Inherits System.Web.UI.Page
    Implements IPageSecurity

    Public ReadOnly Property IndexPage() As String Implements IPageSecurity.IndexPage
        Get
            Dim Page As String
            Try
                Page = CType(Me, IMasterPageIndex).IndexPage
            Catch ex As Exception
                Page = "index.aspx"
            End Try

            Return Page
        End Get
    End Property

    Public ReadOnly Property ModuleName() As String Implements IPageSecurity.ModuleName
        Get

            Return Security.MD5_Hash(System.IO.Path.GetFileName(HttpContext.Current.Request.PhysicalPath).ToLower +
                                  System.IO.Path.GetDirectoryName(HttpContext.Current.Request.PhysicalPath).ToLower)

        End Get

    End Property

    Private Sub Page_Load(ByVal sender As Object, ByVal e As System.EventArgs) Handles Me.Load

        If Not Page.IsPostBack Then

            If Me.ModuleName <> Me.IndexPage Then

                'Dim newSession_IpAddr As String = securityToken.HasMultipleSession(IIf(Not IsNothing(System.Web.HttpContext.Current.Session("token")),
                '                                                                           System.Web.HttpContext.Current.Session("token"),
                '                                                                           "").ToString())

                'If newSession_IpAddr <> "" Then
                '    Session("newSession_IpAddr") = newSession_IpAddr
                '    Response.Redirect("multiplesession.aspx?ref=" + Server.UrlEncode(Me.IndexPage))

                '    Return
                'End If

                Dim publicModules As New List(Of String)
                Dim privateModules As New List(Of String)
                Dim isGranted As Boolean = False

                'Private Modules
                For Each row In dbUtil.executeQuery("Select [id] from tbl_t_adm_module_list where IsPublic='1'").Rows
                    publicModules.Add(row(0).ToString().ToLower())
                Next

                For Each row In dbUtil.executeQuery("Select ltrim([mod_id]) from vwAdmUserPrivillege where sid=@p1",
                                                    New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", IIf(Not IsNothing(System.Web.HttpContext.Current.Session("SID")),
                                                                                                              System.Web.HttpContext.Current.Session("SID"),
                                                                                                              "").ToString())}.ToList()).Rows
                    privateModules.Add(row(0).ToString().ToLower())

                Next

                If Array.IndexOf(publicModules.ToArray(), Me.ModuleName.ToLower) >= 0 Then
                    isGranted = True
                ElseIf Array.IndexOf(privateModules.ToArray(), Me.ModuleName.ToLower) >= 0 Then
                    isGranted = True
                Else

                    isGranted = False
                End If

                Response.Buffer = True
                Response.ExpiresAbsolute = Now().Subtract(New TimeSpan(1, 0, 0, 0))
                Response.Expires = 0
                Response.CacheControl = "no-cache"

                Dim urlQry = From res In Request.Path.ToCharArray()
                             Select res
                             Where res = "/"

                If Not isGranted Then
                    Try
                        If urlQry.Count > 1 Then
                            Response.Redirect("accessdenied.aspx?ref=" + Server.UrlEncode(Request.UrlReferrer.AbsolutePath))
                        Else
                            Response.Redirect("accessdenied.aspx?ref=" + Server.UrlEncode(Request.UrlReferrer.AbsolutePath))
                        End If
                    Catch ex As Exception
                        If urlQry.Count > 1 Then
                            Response.Redirect("accessdenied.aspx?ref=" + Server.UrlEncode(Me.IndexPage))
                        Else
                            Response.Redirect("accessdenied.aspx?ref=" + Server.UrlEncode(Me.IndexPage))
                        End If

                    End Try

                End If
            End If

        End If

    End Sub

End Class