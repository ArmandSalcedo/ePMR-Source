Public Structure plantingMaterials
    Dim code As String
    Dim description As String
    Dim userstamp As String
    Dim datetimestamp As String
End Structure

Public Structure modListing
    Dim modName As String
    Dim modDesc As String
End Structure

Public Structure RoleAccess
    Dim moduleName As String
    Dim isRead As Boolean
    Dim isWrite As Boolean
End Structure

Public Structure Users
    Dim id As String
    Dim ASUserName As String
    Dim ADUserName As String
    Dim fullName As String
    Dim userID As String
    Dim usrLevel As String
End Structure

Public Structure AccountsReview
    Dim _User As Users
    Dim mobileUserName As String
    Dim creationDate As String
    Dim passwordAge As String
    Dim passwordLastSet As String
    Dim PasswordExpires As String
    Dim passwordExpirationInterval As String
    Dim passwordExpirationDate As String
    Dim accountStatus As String
    Dim privileges As String
    Dim lastLogonTime As String
    Dim withADAccount As String
    Dim remarks As String
    Dim division As String
    Dim department As String
    Dim modifiedDate As String
    Dim permission As String
End Structure

Public Structure MobileUsers
    Dim username As String
    Dim userID As String
    Dim password As String
    Dim accessLevel As String
    Dim chgPass As String
    Dim userstmp As String
    Dim dateTimeStmp As String
End Structure

Public Structure UserRoles
    Dim id As String
    Dim isUser As String
    Dim isChecked As Boolean
    Dim role_id As String
    Dim userRole As String
    Dim userRoleDesc As String
End Structure

Public Structure userProfile
    Dim IDNumber As String
    Dim fName As String
    Dim lname As String
    Dim fullname As String
    Dim division As String
    Dim department As String
End Structure

Public Structure UserDef

    Dim _SID As String

    Public Property SID() As String
        Get
            Return _SID
        End Get
        Set(ByVal value As String)
            _SID = value
        End Set
    End Property

    Dim _UserName As String

    Public Property UserName() As String
        Get
            Return _UserName
        End Get
        Set(ByVal value As String)
            _UserName = value
        End Set
    End Property

    Dim _FullName As String

    Public Property FullName() As String
        Get
            Return _FullName
        End Get
        Set(ByVal value As String)
            _FullName = value
        End Set
    End Property

    Dim _AccountDescription As String

    Public Property AccountDescription() As String
        Get
            Return _AccountDescription
        End Get
        Set(ByVal value As String)
            _AccountDescription = value
        End Set
    End Property

    Dim _PasswordAge As String

    Public Property PasswordAge() As String
        Get
            Return _PasswordAge
        End Get
        Set(ByVal value As String)
            _PasswordAge = value
        End Set
    End Property

    Dim _PasswordLastSet As String

    Public Property PasswordLastSet() As String
        Get
            Return _PasswordLastSet
        End Get
        Set(ByVal value As String)
            _PasswordLastSet = value
        End Set
    End Property

    Dim _IsPwdExpires As String

    Public Property IsPwdExpires() As String
        Get
            Return _IsPwdExpires
        End Get
        Set(ByVal value As String)
            _IsPwdExpires = value
        End Set
    End Property

    Dim _PasswordInterval As String

    Public Property PasswordInterval() As String
        Get
            Return _PasswordInterval
        End Get
        Set(ByVal value As String)
            _PasswordInterval = value
        End Set
    End Property

    Dim _PasswordExpDate As String

    Public Property PasswordExpDate() As String
        Get
            Return _PasswordExpDate
        End Get
        Set(ByVal value As String)
            _PasswordExpDate = value
        End Set
    End Property

    Dim _AccountStatus As String

    Public Property AccountStatus() As String
        Get
            Return _AccountStatus
        End Get
        Set(ByVal value As String)
            _AccountStatus = value
        End Set
    End Property

    Dim _Privileges As String

    Public Property Privileges() As String
        Get
            Return _Privileges
        End Get
        Set(ByVal value As String)
            _Privileges = value
        End Set
    End Property

    Dim _LastLogOn As String

    Public Property LastLogOn() As String
        Get
            Return _LastLogOn
        End Get
        Set(ByVal value As String)
            _LastLogOn = value
        End Set
    End Property

    Dim _remarks As String

    Public Property Remarks() As String
        Get
            Return _remarks
        End Get
        Set(ByVal value As String)
            _remarks = value
        End Set
    End Property

    Dim _Path As String

    Public Property Path() As String
        Get
            Return _Path
        End Get
        Set(ByVal value As String)
            _Path = value
        End Set
    End Property

    Sub New(ByVal Username As String, ByVal FullName As String)
        Me.UserName = Username
        Me.FullName = FullName
    End Sub

    Sub New(ByVal SID As String, ByVal UserName As String, ByVal FullName As String,
        ByVal AccountDescription As String, ByVal PasswordAge As String,
        ByVal PasswordLastSet As String, ByVal IsPwdExpires As String)

        Me.SID = SID
        Me.UserName = UserName
        Me.FullName = FullName
        Me.AccountDescription = AccountDescription
        Me.PasswordAge = PasswordAge
        Me.PasswordLastSet = PasswordLastSet
        Me.IsPwdExpires = IsPwdExpires
    End Sub

End Structure

Public Structure existingUser

    Dim _UserName As String

    Public Property UserName() As String
        Get
            Return _UserName
        End Get
        Set(ByVal value As String)
            _UserName = value
        End Set
    End Property

    Dim _ADUsername As String

    Public Property ADUsername() As String
        Get
            Return _ADUsername
        End Get
        Set(ByVal value As String)
            _ADUsername = value
        End Set
    End Property

    Dim _RoleName As String

    Public Property RoleName() As String
        Get
            Return _RoleName
        End Get
        Set(ByVal value As String)
            _RoleName = value
        End Set
    End Property

    Sub New(ByVal Username As String, ByVal ADUsername As String, ByVal roleName As String)
        Me.UserName = Username
        Me.ADUsername = ADUsername
        Me.RoleName = roleName
    End Sub

End Structure

'|==============================|
'| HJH | 6/5/2012               |
'| Struct for PreHarv Detail    |
'|==============================|
Public Structure PreHarvDetails
    Dim field As String
    Dim SurveyDate As String
    Dim SurveyorID As String
    Dim increment As String
    Dim StationNo As String
    Dim TotalSamples As String
    Dim CF1 As String
    Dim CF2 As String
    Dim CF3 As String
    Dim CF4 As String
    Dim CF5 As String
    Dim CF6 As String
    Dim CF7 As String
    Dim CF8 As String
    Dim FF4A As String
    Dim FF5A As String
    Dim FF6A As String
    Dim FF7A As String
    Dim FF8A As String
    Dim FF9A As String
    Dim FF10A As String
    Dim FF12A As String
    Dim FF15A As String
    Dim FF4C As String
    Dim FF5C As String
    Dim FF6C As String
    Dim FF7C As String
    Dim FF8C As String
    Dim FF9C As String
    Dim NF1 As String
    Dim NF2 As String
    Dim NF3 As String
    Dim NF4 As String
    Dim NF5 As String
    Dim NF6 As String
    Dim NF7 As String
    Dim NF8 As String
    Dim sml As String
    Dim mhl As String
    Dim non As String
    Dim rot As String
    Dim ndf As String
    Dim hrv As String
    Dim det As String
    Dim sun As String
    Dim imm As String
    Dim hrt As String
    Dim others As String
End Structure

Public Structure FieldsToBeUploaded
    Dim id As String
    Dim fieldNo As String
    Dim increment As String
    Dim ndate As String
    Dim status As String
End Structure

'|==============================|
'| HJH | 7/24/2012              |
'| Struct for Fruit Sizes       |
'|==============================|
Public Structure FreshFruitSizes
    Dim ffSize4a As Integer
    Dim ffSize4c As Integer
    Dim ffSize5a As Integer
    Dim ffSize5c As Integer
    Dim ffSize6a As Integer
    Dim ffSize6c As Integer
    Dim ffSize7a As Integer
    Dim ffSize7c As Integer
    Dim ffSize8a As Integer
    Dim ffSize8c_1 As Integer
    Dim ffSize8c_2 As Integer
    Dim ffSize9a As Integer
    Dim ffSize9c As Integer
    Dim ffSize10a As Integer
    Dim ffSize12a As Integer
    Dim ffSize15a As Integer
End Structure

Public Structure pctFF
    Dim ffSize4 As String
    Dim ffSize5 As String
    Dim ffSize6 As String
    Dim ffSize7 As String
    Dim ffSize8 As String
    Dim ffSize9 As String
    Dim ffSTotal As String
End Structure

Public Structure sumCFNFSizes
    Dim sum21_2t As String
    Dim sum21_4t As String
    Dim sum2t As String
    Dim sum1t As String
    Dim sums1t As String
    Dim sumss1t As String
    Dim sumndf As String
    Dim sumothers As String
End Structure

Public Structure pctCFNFSizes
    Dim pct21_2t As String
    Dim pct21_4t As String
    Dim pct2t As String
    Dim pct1t As String
    Dim pcts1t As String
    Dim pctss1t As String
    Dim pctndf As String
    Dim pctothers As String
    Dim pctTotal As String
End Structure

Public Structure currNDFDetails
    Dim b1_2 As String
    Dim b1 As String
    Dim wf1 As String
    Dim wf2 As String
    Dim wf3 As String
    Dim dp As String
    Dim ndf1 As String
    Dim ndf2 As String
    Dim ndf3 As String
    Dim ndf4 As String
    Dim nbp As String
    Dim mh As String
    Dim fp As String
    Dim rp As String
    Dim harv As String
    Dim df As String
End Structure

Public Structure currNDFHeader
    Dim mapDensity As Decimal
    Dim apss As Decimal
End Structure

Public Structure PreHarvestSummary
    Dim APW As String
    Dim APA As String
    Dim BPA As String
    Dim TPA As String
    Dim pctNP As String
    Dim sumNP As String
    Dim cfTons As String
    Dim hdr As PreHarvHeader
    Dim np As sumNonProd
    Dim ff As pctFF
    Dim cf As pctCFNFSizes
    Dim nf As pctCFNFSizes
End Structure

Public Structure PreHarvHeader
    Dim fieldnum As String
    Dim increment As String
    Dim ndate As String
    Dim acre As String
    Dim crop As String
    Dim variety As String
    Dim density As String
    Dim stations As String
End Structure

Public Structure SumFFSizes
    Dim sumFFSize4a As Integer
    Dim sumFFSize4c As Integer
    Dim sumFFSize5a As Integer
    Dim sumFFSize5c As Integer
    Dim sumFFSize6a As Integer
    Dim sumFFSize6c As Integer
    Dim sumFFSize7a As Integer
    Dim sumFFSize7c As Integer
    Dim sumFFSize8a As Integer
    Dim sumFFSize8c_1 As Integer
    Dim sumFFSize8c_2 As Integer
    Dim sumFFSize9a As Integer
    Dim sumFFSize9c As Integer
    Dim sumFFSize10a As Integer
    Dim sumFFSize12a As Integer
    Dim sumFFSize15a As Integer
End Structure

Public Structure sumNonProd
    Dim small As String
    Dim missingHills As String
    Dim nonbearing As String
    Dim rotten As String
    Dim sunburn As String
    Dim immature As String
    Dim heartrot As String
    Dim faciated As String
    Dim damagedfruit As String
    Dim f200 As String
    Dim others As String
End Structure

Public Structure APAapw
    Dim APA As String
    Dim APW As String
End Structure