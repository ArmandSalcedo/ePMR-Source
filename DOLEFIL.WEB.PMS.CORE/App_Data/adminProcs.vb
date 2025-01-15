Imports System.Web.Script.Serialization
Imports System.Web.Services
Imports ActiveDirectoryUtils

' To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line.
<System.Web.Script.Services.ScriptService()>
<WebService(Namespace:="http://tempuri.org/")>
<WebServiceBinding(ConformsTo:=WsiProfiles.BasicProfile1_1)>
<Global.Microsoft.VisualBasic.CompilerServices.DesignerGenerated()>
Public Class adminProcs
    Inherits System.Web.Services.WebService

    <WebMethod()>
    Public Function UpdateModuleSecurity(ByVal data As String, ByVal uid As String, ByVal token As String) As Boolean

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Return Nothing
        End If

        Dim modules As List(Of ModuleDefinition) = New JavaScriptSerializer().Deserialize(Of List(Of ModuleDefinition))(data)
        Dim sql As String
        Dim params As New List(Of dbUtil.sqlParam)

        dbUtil.executeDML("delete from tbl_t_adm_module_list")

        sql = "INSERT INTO tbl_t_adm_module_list     " +
              "	([id], [name], [path], [description], [IsPublic], [CreatedBy], [CrtTimeStamp]) " +
              "VALUES (@p1, @p2, @p3, @p4, @p5, @p6, @p7)"

        For Each md As ModuleDefinition In modules

            params.Clear()
            params.Add(New dbUtil.sqlParam("@p1", Security.MD5_Hash(md.moduleName.ToString().ToLower + HttpUtility.UrlDecode(md.path.ToString()).ToLower)))
            params.Add(New dbUtil.sqlParam("@p2", md.moduleName.ToString()))
            params.Add(New dbUtil.sqlParam("@p3", HttpUtility.UrlDecode(md.path.ToString())))
            params.Add(New dbUtil.sqlParam("@p4", md.description.ToString()))
            params.Add(New dbUtil.sqlParam("@p5", md.isPublic))
            params.Add(New dbUtil.sqlParam("@p6", ""))
            params.Add(New dbUtil.sqlParam("@p7", Now))

            dbUtil.executeDML(sql, params)
            If md.isPublic = "1" Then addAdminHistory(uid, "Updated", "Include " + md.moduleName + " in module security settings")
        Next

        Return True
    End Function

    <WebMethod()>
    Public Function GetModules(ByVal uid As String, ByVal token As String) As List(Of ModuleDefinition)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Return Nothing
        End If

        Dim ret As New List(Of ModuleDefinition)

        For Each row As DataRow In dbUtil.executeQuery("select [id], [name], [path], [description] from tbl_t_adm_module_list " +
                                                       "where isPublic='0' order by [path], [name]").Rows
            Try
                ret.Add(New ModuleDefinition(row("id"), row("name"), row("path"), row("description"), "0"))
            Catch ex As Exception
            End Try
        Next

        Return ret
    End Function

    <WebMethod()>
    Public Function GetGroupPermission(ByVal groupId As String, ByVal uid As String, ByVal token As String) As List(Of ModuleDefinition)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Return Nothing
        End If

        Dim ret As New List(Of ModuleDefinition)

        For Each row As DataRow In dbUtil.executeQuery("SELECT [ugroup_id], [description], [mod_id], [name], [path], [mod_desc], [CreatedBy] " +
                                                       "	   , [CrtTimeStamp], [UpdatedBy], [UpdtTimeStamp]   " +
                                                       "FROM [vw_adm_ugroup_priv] " +
                                                       "where [ugroup_id] = '" + groupId + "' ").Rows
            Try
                ret.Add(New ModuleDefinition(row("mod_id"), row("name"), row("path"), row("mod_desc"), "0"))
            Catch ex As Exception
            End Try
        Next

        Return ret
    End Function

    <WebMethod()>
    Public Sub SaveOrUpdateGroup(ByVal groupName As String, ByVal groupDesc As String, ByVal permission As String, ByVal newRecord As String, ByVal uid As String, ByVal token As String)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Exit Sub
        End If

        Dim sql As String = "INSERT INTO HRSFGPDT(GPNM,GPMOD) VALUES(?,?)"
        Dim action As String

        If newRecord = "true" Then
            dbUtil.executeDML("INSERT INTO tbl_t_adm_user_groups " +
                              "	([ugroup_id], [description], [CreatedBy], [CrtTimeStamp]) " +
                              "VALUES  (@p1, @p2, @p3, @p4)",
                              New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", groupName.Trim),
                                                     New dbUtil.sqlParam("@p2", groupDesc.Trim),
                                                     New dbUtil.sqlParam("@p3", ""),
                                                     New dbUtil.sqlParam("@p4", Now)}.ToList)
            action = "Created"
            addAdminHistory(uid, action, "Created a group name: " + groupName.Trim)
        Else
            dbUtil.executeDML("UPDATE tbl_t_adm_user_groups " +
                              " set [description]=@p1, [UpdatedBy]=@p2, [UpdtTimeStamp]=@p3 " +
                              "WHERE [ugroup_id]=@p4",
                              New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", groupDesc.Trim),
                                                     New dbUtil.sqlParam("@p2", ""),
                                                     New dbUtil.sqlParam("@p3", Now),
                                                     New dbUtil.sqlParam("@p4", groupName.Trim)}.ToList)
            action = "Updated"
            addAdminHistory(uid, action, "Updated a group name: " + groupName.Trim)
        End If

        dbUtil.executeDML("Delete From tbl_t_adm_ugroup_priv WHERE [ugroup_id]=@p1 ",
                          New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", groupName.Trim)}.ToList)

        Dim modules As List(Of AllowedModule) = New JavaScriptSerializer().Deserialize(Of List(Of AllowedModule))(permission)
        For Each m As AllowedModule In modules

            dbUtil.executeDML("Insert into tbl_t_adm_ugroup_priv ([rowid],[ugroup_id],[mod_id])" +
                              "Values(@p1, @p2, @p3)",
                          New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", Guid.NewGuid().ToString()),
                                                 New dbUtil.sqlParam("@p2", groupName.Trim),
                                                 New dbUtil.sqlParam("@p3", m.moduleId)}.ToList)

            addAdminHistory(uid, action, "Include module: " + m.moduleName + " as module of group name: " + groupName.Trim)
        Next

    End Sub

    Private Sub addAdminHistory(ByVal uid As String, ByVal action As String, ByVal actDesc As String)
        dbUtil.executeDML("INSERT INTO tbl_t_adm_history([WorkStation],[UserID],[Action],[ActionDescription],[ActionDate]) " +
                                "VALUES (@p1, @p2, @p3, @p4, @p5)",
                                New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", dnsUtil.getHostName(Me.Context.Request.ServerVariables("REMOTE_ADDR")).ToString.ToUpper),
                                                       New dbUtil.sqlParam("@p2", uid),
                                                       New dbUtil.sqlParam("@p3", action),
                                                       New dbUtil.sqlParam("@p4", actDesc),
                                                       New dbUtil.sqlParam("@p5", Date.Now)}.ToList)
    End Sub

    <WebMethod()>
    Public Function GetAllUserGroups(ByVal uid As String, ByVal token As String) As List(Of UserGroup)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Return Nothing
        End If

        Dim ret As New List(Of UserGroup)

        For Each row As DataRow In dbUtil.executeQuery("select [ugroup_id], [description], [CreatedBy], [CrtTimeStamp] " +
                                                       "from tbl_t_adm_user_groups order by [ugroup_id] ").Rows
            ret.Add(New UserGroup(row("ugroup_id"), row("description"), row("CreatedBy"), row("CrtTimeStamp")))
        Next

        Return ret
    End Function

    <WebMethod()>
    Public Sub deleteUserGroup(ByVal groupName As String, ByVal uid As String, ByVal token As String)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Exit Sub
        End If

        dbUtil.executeDML("delete from tbl_t_adm_ugroup_priv where ugroup_id = @p1",
                          New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", groupName)}.ToList)

        dbUtil.executeDML("delete from tbl_t_adm_user_groups where ugroup_id = @p1",
                          New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", groupName)}.ToList)

        addAdminHistory(uid, "Deleted", "Deleted group name: " + groupName)

    End Sub

    <WebMethod()>
    Public Function getAdUsers(ByVal userid As String, ByVal uid As String, ByVal token As String) As List(Of AD_User)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Return Nothing
        End If

        Dim AdUsers As New List(Of AD_User)
        Dim ad As New adQuery()
        Dim dict As SortedDictionary(Of String, String()) = ad.GetAD_Users(userid, adQuery.FilterType.UserName)
        Dim users = From res In dict
                    Let userName = res.Value(1)
                    Order By userName
                    Select res.Value

        'Array Value Definition
        'String[0] : SID
        'String[1] : User Name
        'String[2] : User's Full Name
        'String[3] : Account Description
        'String[4] : Password Age
        'String[5] : Password Last Set
        'String[6] : Password Expires (true/false)
        'String[7] : Password Expiration Interval
        'String[8] : Password Expiration Date
        'String[9] : Account Status
        'String[10] : Privileges
        'String[11]: Last Log-on Time
        'String[12]: Account Remarks

        'Me.data.Add(New UserDef(data(0), data(1), data(2), data(3), data(4), data(5), data(6), data(7), data(8), data(9), data(10), data(11), data(12)))

        For Each User As String() In users
            Dim tUserId As String = User(0)
            If Not AdUsers.Exists(Function(x) x.SID = tUserId) Then
                AdUsers.Add(New AD_User(User(0), User(1), User(2), User(9), User(8), User(3)))
            End If
        Next

        Return AdUsers
    End Function

    <WebMethod()>
    Public Sub SaveOrUpdateUser(ByVal operation As String, ByVal sid As String, ByVal userId As String, ByVal fullName As String,
                                ByVal approvalCode As String, ByVal memberOf As String, ByVal uid As String, ByVal token As String)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Exit Sub
        End If

        Dim privillege As List(Of String) = New JavaScriptSerializer().Deserialize(Of List(Of String))(memberOf)

        Select Case operation.ToLower().Trim()
            Case "add"

                dbUtil.executeDML("INSERT INTO tbl_t_adm_users ([sID], uname, dname, approvalCode, CreatedBy, CrtTimeStamp) " +
                          "values (@p1, @p2, @p3, @p4, @p5, @p6)",
                          New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", sid),
                                                 New dbUtil.sqlParam("@p2", userId),
                                                 New dbUtil.sqlParam("@p3", fullName),
                                                 New dbUtil.sqlParam("@p4", Security.SHA_Hash(approvalCode.Trim())),
                                                 New dbUtil.sqlParam("@p5", uid),
                                                 New dbUtil.sqlParam("@p6", Now.ToString)}.ToList)

                For Each p In privillege
                    dbUtil.executeDML("INSERT INTO tbl_t_adm_user_membr([rowId], [sid], [ugroup_id]) " +
                                      "VALUES (@p1, @p2, @p3)",
                                      New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", Guid.NewGuid().ToString()),
                                                             New dbUtil.sqlParam("@p2", sid),
                                                             New dbUtil.sqlParam("@p3", p)}.ToList)

                    addAdminHistory(uid, "Created", "Created an access for " + userId + " as member of " + p)
                Next

            Case "update"

                If approvalCode.Trim() <> "" Then
                    dbUtil.executeDML("update tbl_t_adm_users set uname=@p1, dname=@p2, approvalCode=@p3, UpdatedBy=@p4, UpdtTimeStamp=@p5 where [SID]=@p6 ",
                                  New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", userId),
                                                         New dbUtil.sqlParam("@p2", fullName),
                                                         New dbUtil.sqlParam("@p3", Security.SHA_Hash(approvalCode.Trim())),
                                                         New dbUtil.sqlParam("@p4", uid),
                                                         New dbUtil.sqlParam("@p5", Now.ToString()),
                                                         New dbUtil.sqlParam("@p6", sid)}.ToList)
                Else
                    dbUtil.executeDML("update tbl_t_adm_users set uname=@p1, dname=@p2, UpdatedBy=@p3, UpdtTimeStamp=@p4 where [SID]=@p5 ",
                                  New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", userId),
                                                         New dbUtil.sqlParam("@p2", fullName),
                                                         New dbUtil.sqlParam("@p3", uid),
                                                         New dbUtil.sqlParam("@p4", Now.ToString()),
                                                         New dbUtil.sqlParam("@p5", sid)}.ToList)
                End If

                dbUtil.executeDML("delete tbl_t_adm_user_membr where sid=@p1 ",
                                  New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", sid)}.ToList)

                For Each p In privillege
                    dbUtil.executeDML("INSERT INTO tbl_t_adm_user_membr([rowId], [sid], [ugroup_id]) " +
                                      "VALUES (@p1, @p2, @p3)",
                                      New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", Guid.NewGuid().ToString()),
                                                             New dbUtil.sqlParam("@p2", sid),
                                                             New dbUtil.sqlParam("@p3", p)}.ToList)

                    addAdminHistory(uid, "Updated", "Updated an access for " + userId + " as member of " + p)
                Next

        End Select

    End Sub

    <WebMethod()>
    Public Function UpdateApprovalCode(ByVal sid As String, ByVal oldCode As String, ByVal newCode As String, ByVal uid As String, ByVal token As String) As String

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Return Nothing
        End If

        If ApproverUtility.validateApprovalCode(sid, oldCode) Then
            dbUtil.executeDML("update tbl_t_adm_users set  approvalCode=@p1 where [SID]=@p2 ",
                  New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", Security.SHA_Hash(newCode.Trim())),
                                         New dbUtil.sqlParam("@p2", sid)}.ToList)

            Return "Success: Approval Code successfully updated."
        Else
            Return "Error: Invalid Approval Code."
        End If

    End Function

    <WebMethod()>
    Public Sub DeleteUser(ByVal sid As String, ByVal uid As String, ByVal token As String)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Exit Sub
        End If

        Dim userId As String = dbUtil.executeQuery("Select [uname] from tbl_t_adm_users where sid=@p1 ",
                           New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", sid)}.ToList).Rows(0)(0)

        dbUtil.executeDML("delete tbl_t_adm_user_membr where sid=@p1 ",
                                   New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", sid)}.ToList)

        dbUtil.executeDML("delete tbl_t_adm_users where sid=@p1 ",
                           New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", sid)}.ToList)

        addAdminHistory(uid, "Deleted", "Deleted " + userId + " as an eGatepass user")
    End Sub

    <WebMethod()>
    Public Function SearchSystemUser(ByVal userId As String, ByVal uid As String, ByVal token As String) As List(Of AD_User)
        Dim ret As New List(Of AD_User)

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Return Nothing
        End If

        Dim ad As New adQuery()
        'Array Value Definition
        'String[0] : SID
        'String[1] : User Name
        'String[2] : User's Full Name
        'String[3] : Account Description
        'String[4] : Password Age
        'String[5] : Password Last Set
        'String[6] : Password Expires (true/false)
        'String[7] : Password Expiration Interval
        'String[8] : Password Expiration Date
        'String[9] : Account Status
        'String[10] : Privileges
        'String[11]: Last Log-on Time
        'String[12]: Account Remarks

        For Each row As DataRow In dbUtil.executeQuery("SELECT sid, uname, dname, lastLogon from tbl_t_adm_users where uname like @p1 ",
                                                       New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", "%" + userId + "%")}.ToList).Rows

            Dim acctStatus As String
            Dim pwdExpDate As Date
            Dim DivDept As String = ""
            Dim dict As SortedDictionary(Of String, String()) = ad.GetAD_Users(row("uname").ToString(), adQuery.FilterType.UserName)
            Dim users = From res In dict
                        Let userName = res.Value(1)
                        Order By userName
                        Select res.Value

            acctStatus = "Invalid AD Acct."
            pwdExpDate = Now
            For Each User As String() In users
                acctStatus = User(9)
                pwdExpDate = User(8)
                DivDept = User(3)
                Exit For
            Next

            ret.Add(New AD_User(row("sid"),
                                row("uname"),
                                row("dname"),
                                acctStatus,
                                pwdExpDate,
                                DivDept))

        Next

        Return ret
    End Function

    <WebMethod()>
    Public Function getSystemUser(ByVal sid As String, ByVal uid As String, ByVal token As String) As SystemUser
        Dim ret As New SystemUser()

        If Not securityToken.ValidateToken(Me.Context.Request.ServerVariables("REMOTE_ADDR"), uid, token) Then
            Err.Raise(530, , "Invalid token.", , )
            Return Nothing
        End If

        ret = getSystemUser(sid)

        Return ret
    End Function

    Public Function getSystemUser(ByVal sid As String) As SystemUser
        Dim ret As New SystemUser()
        Dim privillege As New List(Of String)

        Dim ad As New adQuery()
        'Array Value Definition
        'String[0] : SID
        'String[1] : User Name
        'String[2] : User's Full Name
        'String[3] : Account Description
        'String[4] : Password Age
        'String[5] : Password Last Set
        'String[6] : Password Expires (true/false)
        'String[7] : Password Expiration Interval
        'String[8] : Password Expiration Date
        'String[9] : Account Status
        'String[10] : Privileges
        'String[11]: Last Log-on Time
        'String[12]: Account Remarks

        For Each row As DataRow In dbUtil.executeQuery("SELECT sID, Uname, LastName, lastLogon, LastTerminal from tbl_t_adm_users where sid = @p1 ",
                                                       New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", sid)}.ToList).Rows

            Dim acctStatus, uName, dName, divDept As String
            Dim pwdExpDate As Date
            Dim dict As SortedDictionary(Of String, String()) = ad.GetAD_Users(row("uname").ToString(), adQuery.FilterType.UserName)
            Dim users = From res In dict
                        Let userName = res.Value(1)
                        Order By userName
                        Select res.Value

            uName = ""
            dName = ""
            divDept = ""
            acctStatus = "Invalid AD Acct."
            pwdExpDate = Now
            For Each User As String() In users
                uName = User(1)
                dName = User(2)
                acctStatus = User(9)
                pwdExpDate = User(8)
                divDept = User(3)
                Exit For
            Next

            ret.SID = row("sid")

            If acctStatus = "Invalid AD Acct." Then
                ret.UserName = row("uname")
                ret.FullName = row("dname")
            Else
                ret.UserName = uName
                ret.FullName = dName
                ret.DivisionDepartment = divDept
            End If

            ret.AcctStatus = acctStatus
            ret.PwdExpDate = pwdExpDate

            Try
                ret.LastSystemLogOn = row("lastLogon")
            Catch ex As Exception
                ret.LastSystemLogOn = ""
            End Try

            Try
                ret.LastWorkStn = row("LastTerminal")
            Catch ex As Exception
                ret.LastWorkStn = ""
            End Try

            For Each rowP As DataRow In dbUtil.executeQuery("SELECT ugroup_id from tbl_t_adm_user_membr where sid = @p1 ",
                                                            New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", sid)}.ToList).Rows
                privillege.Add(rowP("ugroup_id").ToString)
            Next

            ret.Privillege = privillege.ToArray()

        Next

        Return ret
    End Function

    <WebMethod(EnableSession:=True)>
    Public Function GenerateDeviceID() As String
        Return Guid.NewGuid.ToString()
    End Function

    <WebMethod(EnableSession:=True)>
    Public Sub SetDeviceId(ByVal deviceID As String, ByVal gateId As String, ByVal location As String, ByVal deviceType As String)
        Dim ipv4 As String = Me.Context.Request.ServerVariables("REMOTE_ADDR")
        Dim host As String = ""

        Try
            host = System.Net.Dns.GetHostEntry(ipv4).HostName
        Catch ex As Exception
        End Try

        'delete previous queue entry
        dbUtil.executeDML("Delete from mq.tbl_m_clients where gate_id=@p1 and device_type=@p2",
                         New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", gateId),
                                                New dbUtil.sqlParam("@p2", deviceType.ToUpper().Trim())}.ToList)

        'delete previous device entry
        dbUtil.executeDML("Delete from mq.tbl_m_clients where client_id=@p1 ",
                         New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", deviceID)}.ToList())

        dbUtil.executeDML("INSERT INTO [mq].[tbl_m_clients] ([client_id], [client_name], [gate_id], [device_type], [ipv4_address], [host_name]) " +
                          " VALUES (@p1, @p2, @p3, @p4, @p5, @p6) ",
                                 New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", deviceID.Trim()),
                                                        New dbUtil.sqlParam("@p2", location.Trim()),
                                                        New dbUtil.sqlParam("@p3", gateId.Trim()),
                                                        New dbUtil.sqlParam("@p4", deviceType.ToUpper().Trim()),
                                                        New dbUtil.sqlParam("@p5", ipv4),
                                                        New dbUtil.sqlParam("@p6", host)}.ToList)
    End Sub

    <WebMethod(EnableSession:=True)>
    Public Function SetSessionDeviceId(ByVal deviceId As String) As Boolean

        Dim ipv4 As String = Me.Context.Request.ServerVariables("REMOTE_ADDR")
        Dim host As String = ""

        Try
            host = System.Net.Dns.GetHostEntry(ipv4).HostName
        Catch ex As Exception
        End Try

        If Val(dbUtil.executeQuery("Select count(*) from mq.tbl_m_clients where client_id=@p1",
                                    New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", deviceId)}.ToList).Rows(0)(0)) > 0 Then

            'update host address
            dbUtil.executeDML("Update [mq].[tbl_m_clients] set [ipv4_address]=@p1, [host_name]=@p2 where [client_id]=@p3 ",
                                 New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", ipv4),
                                                        New dbUtil.sqlParam("@p2", host),
                                                        New dbUtil.sqlParam("@p3", deviceId)}.ToList)

            HttpContext.Current.Session("DeviceId") = deviceId
            Return True
            Exit Function
        End If

        HttpContext.Current.Session("DeviceId") = Nothing
        Return False
    End Function

    <WebMethod(EnableSession:=True)>
    Public Function ValidateLogin(ByVal uid As String, ByVal password As String) As String
        Dim adm As New adminProcs
        Dim ad As New adQuery
        Dim adResult As adQuery.ValidateAdResut
        Dim result As String = "invalid_user"
        Dim SID, Token As String
        Dim sysUser As New SystemUser
        Dim Remote_Addr As String = HttpContext.Current.Request.ServerVariables("REMOTE_ADDR")
        adResult = ad.ValidateActiveDirectoryLogin(uid, password)

        If adResult.success = True Then
            SID = adResult.SID
            sysUser = adm.getSystemUser(SID)

            If sysUser.SID <> "" Then
                'update user profile / last logon
                dbUtil.executeDML("update tbl_t_adm_users set uname=@p1, dname=@p2, LastLogon=@p3, LastTerminal=@p4 where [SID]=@p5 ",
                                          New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", sysUser.UserName),
                                                                 New dbUtil.sqlParam("@p2", sysUser.FullName),
                                                                 New dbUtil.sqlParam("@p3", Now),
                                                                 New dbUtil.sqlParam("@p4", Remote_Addr),
                                                                 New dbUtil.sqlParam("@p5", SID)}.ToList)

                'set session variables
                Token = securityToken.CreateToken(Remote_Addr, sysUser.UserName)
                HttpContext.Current.Session("UserInfo") = sysUser
                HttpContext.Current.Session("SID") = sysUser.SID
                HttpContext.Current.Session("UID") = sysUser.UserName
                HttpContext.Current.Session("DNAME") = sysUser.FullName
                HttpContext.Current.Session("Token") = Token
                result = "success"
            End If

        End If

        Return result
    End Function

    <WebMethod(EnableSession:=True)>
    Public Sub Logout()

        If Not IsNothing(HttpContext.Current.Session("Token")) Then
            'set session variables
            dbUtil.executeDML("update [tbl_t_adm_security_token] set  [logout]='true' where [token]=@p1 ",
                  New dbUtil.sqlParam() {New dbUtil.sqlParam("@p1", HttpContext.Current.Session("Token").ToString)}.ToList)

            HttpContext.Current.Session("UserInfo") = Nothing
            HttpContext.Current.Session("UID") = Nothing
            HttpContext.Current.Session("DNAME") = Nothing
            HttpContext.Current.Session("Token") = Nothing
            HttpContext.Current.Session("DeviceId") = Nothing
        End If

    End Sub

End Class