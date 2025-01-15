Public Class UserGroup
    Private _ugroup_id, _description, _CreatedBy, _UpdatedBy, _UpdtTimeStamp As String
    Private _CrtTimeStamp As Date

    Public Property ugroup_id() As String
        Get
            Return _ugroup_id
        End Get
        Set(ByVal value As String)
            _ugroup_id = value
        End Set
    End Property

    Public Property description() As String
        Get
            Return _description
        End Get
        Set(ByVal value As String)
            _description = value
        End Set
    End Property

    Public Property CreatedBy() As String
        Get
            Return _CreatedBy
        End Get
        Set(ByVal value As String)
            _CreatedBy = value
        End Set
    End Property

    Public Property CrtTimeStamp() As Date
        Get
            Return _CrtTimeStamp
        End Get
        Set(ByVal value As Date)
            _CrtTimeStamp = value
        End Set
    End Property

    Public Property UpdatedBy() As String
        Get
            Return _UpdatedBy
        End Get
        Set(ByVal value As String)
            _UpdatedBy = value
        End Set
    End Property

    Public Property UpdtTimeStamp() As String
        Get
            Return _UpdtTimeStamp
        End Get
        Set(ByVal value As String)
            _UpdtTimeStamp = value
        End Set
    End Property

    Sub New(ByVal ugroup_id As String, ByVal description As String, ByVal CreatedBy As String, ByVal CrtTimeStamp As Date, ByVal UpdatedBy As String, ByVal UpdtTimeStamp As String)
        Me.ugroup_id = ugroup_id
        Me.description = Me.description
        Me.CreatedBy = CreatedBy
        Me.CrtTimeStamp = CrtTimeStamp
        Me.UpdatedBy = UpdatedBy
        Me.UpdtTimeStamp = UpdtTimeStamp
    End Sub

    Sub New(ByVal ugroup_id As String, ByVal description As String, ByVal CreatedBy As String, ByVal CrtTimeStamp As Date)
        Me.ugroup_id = ugroup_id
        Me.description = description
        Me.CreatedBy = CreatedBy
        Me.CrtTimeStamp = CrtTimeStamp

    End Sub

    Sub New()

    End Sub

End Class