Public Class ModuleDefinition
    Public moduleId As String
    Public moduleName As String
    Public path As String
    Public description As String
    Public isPublic As String

    Sub New(ByVal moduleName As String, ByVal path As String, ByVal description As String, ByVal isPublic As String)
        Me.moduleId = ""
        Me.moduleName = moduleName
        Me.path = path
        Me.description = description
        Me.isPublic = isPublic
    End Sub

    Sub New(ByVal moduleId As String, ByVal moduleName As String, ByVal path As String, ByVal description As String, ByVal isPublic As String)
        Me.moduleId = moduleId
        Me.moduleName = moduleName
        Me.path = path
        Me.description = description
        Me.isPublic = isPublic
    End Sub

End Class

Public Structure AllowedModule
    Dim moduleId As String
    Dim moduleName As String
    Dim isAllowed As String
End Structure

Public Class AD_User
    Private _sid As String

    Public Property SID() As String
        Get
            Return _sid
        End Get
        Set(ByVal value As String)
            _sid = value
        End Set
    End Property

    Private _UserName As String

    Public Property UserName() As String
        Get
            Return _UserName
        End Get
        Set(ByVal value As String)
            _UserName = value
        End Set
    End Property

    Private _FullName As String

    Public Property FullName() As String
        Get
            Return _FullName
        End Get
        Set(ByVal value As String)
            _FullName = value
        End Set
    End Property

    Private _AcctStatus As String

    Public Property AcctStatus() As String
        Get
            Return _AcctStatus
        End Get
        Set(ByVal value As String)
            _AcctStatus = value
        End Set
    End Property

    Private _PwdExpDate As String

    Public Property PwdExpDate() As String
        Get
            Return _PwdExpDate
        End Get
        Set(ByVal value As String)
            _PwdExpDate = value
        End Set
    End Property

    Private _DivisionDepartment As String

    Public Property DivisionDepartment() As String
        Get
            Return _DivisionDepartment
        End Get
        Set(ByVal value As String)
            _DivisionDepartment = value
        End Set
    End Property

    Sub New(ByVal SID As String,
            ByVal UserName As String,
            ByVal FullName As String,
            ByVal AcctStatus As String,
            ByVal PwdExpDate As String,
            ByVal DivisionDepartment As String)

        Me.SID = SID
        Me.UserName = UserName
        Me.FullName = FullName
        Me.AcctStatus = AcctStatus
        Me.PwdExpDate = PwdExpDate
        Me.DivisionDepartment = DivisionDepartment
    End Sub

    Sub New()

        Me.SID = ""
        Me.UserName = ""
        Me.FullName = ""
        Me.AcctStatus = ""
        Me.PwdExpDate = ""
    End Sub

End Class

Public Class SystemUser
    Inherits AD_User

    Private _LastSystemLogOn As String

    Public Property LastSystemLogOn() As String
        Get
            Return _LastSystemLogOn
        End Get
        Set(ByVal value As String)
            _LastSystemLogOn = value
        End Set
    End Property

    Private _LastWorkStn As String

    Public Property LastWorkStn() As String
        Get
            Return _LastWorkStn
        End Get
        Set(ByVal value As String)
            _LastWorkStn = value
        End Set
    End Property

    Private _Privillege As String()

    Public Property Privillege() As String()
        Get
            Return _Privillege
        End Get
        Set(ByVal value As String())
            _Privillege = value
        End Set
    End Property

    Sub New(ByVal SID As String,
        ByVal UserName As String,
        ByVal FullName As String,
        ByVal AcctStatus As String,
        ByVal PwdExpDate As String,
        ByVal LastSystemLogOn As Date,
        ByVal LastWorkStn As String,
        ByVal Privillege As String())

        MyBase.SID = SID
        MyBase.UserName = UserName
        MyBase.FullName = FullName
        MyBase.AcctStatus = AcctStatus
        MyBase.PwdExpDate = PwdExpDate
        Me.LastSystemLogOn = LastSystemLogOn
        Me.LastWorkStn = LastSystemLogOn
        Me.Privillege = Privillege

    End Sub

    Sub New(ByVal SID As String,
            ByVal UserName As String,
            ByVal FullName As String,
            ByVal AcctStatus As String,
            ByVal PwdExpDate As String)

        MyBase.SID = SID
        MyBase.UserName = UserName
        MyBase.FullName = FullName
        MyBase.AcctStatus = AcctStatus
        MyBase.PwdExpDate = PwdExpDate
    End Sub

    Sub New()
        MyBase.New()
    End Sub

End Class