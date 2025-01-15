/*
-----------------------------------------------------------------------------------
| This function follows security module checking if the user has rights to access |
| this page else redirects to access denied                                       |
| Uses local storage                                                              |
| reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage |
-----------------------------------------------------------------------------------
*/
$(document).ready(function () {
    if (localStorage.getItem("pms_empId") === null) {
        window.location.href = "/Forms/accessdenied1.aspx";
    } else {
        var isGranted = CheckAccess(CLDecrypt(localStorage.getItem("pms_SID")));
        if (isGranted >= 1) {
            InitAdmUserGroup();
            $(document).ajaxStart(function () {
                $("#loadingDiv").show();
            });

            $(document).ajaxStop(function () {
                $("#loadingDiv").hide();
            });

            var isAdd = 0;
        }
        else {
            window.location.href = "/Forms/accessdenied1.aspx";
        }
    }
});

/*
------------------------------------------------------------------------------------
| This functions initializes admin user groups and runs the required functions     |
| Also this initializes the event handlers such as clicks                          |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                    |
------------------------------------------------------------------------------------
*/
function InitAdmUserGroup() {
    InitUserGroup();

    $('#addNewUserGroup').on('click', function () {
        $('#mdlUserType').modal('show');
        $('#mdlTitle').text('Add User Group')
        $('#btnDeleteUserGroup').hide();
        isAdd = 1;
    });

    $('#btnCancel').on('click', function () {
        $('#mdlUserType').modal('toggle');

        $('#userTypeId').val('');
        $('#txtUserType').val('');
        $('#txtUserDescription').val('');
        isAdd = 1;
    });

    $('#addNewUserGroup').on('click', function () {
        $('#mdlUserType').modal('show');
        $('#mdlTitle').text('Add User Group')
        $('#btnDeleteUserType').hide();
        isAdd = 1;
    });

    $('#btnCancel').on('click', function () {
        $('#mdlUserType').modal('toggle');
        $('#userTypeId').val('');
        $('#txtUserType').val('');
        $('#txtUserDescription').val('');
        isAdd = 1;
    });

    $('#btnSaveUserGroup').on('click', function () {
        $userGroupId = $('#userGroupId').val();
        $userGroup = $('#txtUserGroup').val();
        $userGroupDescription = $('#userGroupDescription').val();

        if ($userGroup == '' || $userGroupDescription == '') {
            swal({
                type: 'error',
                text: 'Please fill in required fields'
            });
        }
        else {
            swal({
                text: 'Are you sure you want to save user group?',
                type: 'info',
                showCancelButton: true,
                animation: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Confirm'
            }).then(function () {
                SaveUserGroup($userGroupId, $userGroup, $userGroupDescription);
                AddTrail('Saved usergroup ' + $userGroup, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
            });
        }
    });

    $('#btnDeleteUserGroup').on('click', function () {
        $userGroupId = $('#userGroupId').val();

        swal({
            text: 'Are you sure you want to delete this user?',
            type: 'info',
            showCancelButton: true,
            animation: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            DeleteUserType($userGroupId);
            AddTrail('Deleted usergroup ' + $userGroupId, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
        });
    });

    $('#mdlUserType').on('hidden.bs.modal', function () {
        $('#userGroupId').val('');
        $('#txtUserGroup').val('');
        $('#userGroupDescription').val('');
        isAdd = 1;
    });
}

/*
------------------------------------------------------------------------------------
| This functions initializes the user group table                                  |
| The table is initialized as jquery datatable. This also uses ajax                |
| Reference: (Datatables) https://datatables.net/                                  |
|            (Ajax) http://api.jquery.com/jquery.ajax/                             |
------------------------------------------------------------------------------------
*/
function InitUserGroup() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAllUserGroups",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                $('#tblUserGroup').DataTable().destroy();

                $('#tblUserGroup').DataTable({
                    scrollY: "300px",
                    scrollX: "250px",
                    bInfo: false,
                    scrollCollapse: true,
                    searching: false,
                    paging: false,
                    data: myData.data,
                    columns: [
                    {
                        data: 'GroupName',
                        "bSortable": false
                    },
                    {
                        data: 'description',
                        "bSortable": false
                    }
                    ],
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    }).done(function () {
        var table = $('#tblUserGroup').DataTable();

        $('#tblUserGroup tbody').off('click');

        $('#tblUserGroup tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();
            $('#userGroupId').val(tbData.ugroup_id);
            $('#txtUserGroup').val(tbData.GroupName);
            $('#userGroupDescription').val(tbData.description);
            $('#btnCancel').show();

            isAdd = 0;
            $('#mdlTitle').text('Update User Group');
            $('#btnDeleteUserGroup').show();
            $('#mdlUserType').modal('show');
        });
    });
}

/*
------------------------------------------------------
| This function saves user group/type                |
| Uses ajax                                          |
| Reference: http://api.jquery.com/jquery.ajax/      |
------------------------------------------------------
*/
function SaveUserGroup(userGroupId, userGroup, userGroupDescription) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveUserGroup",
        data: JSON.stringify({ userGroupId: userGroupId, userGroup: userGroup, userGroupDescription: userGroupDescription }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                $('#mdlUserType').modal('hide');
                InitUserGroup();
                swal({
                    type: 'success',
                    text: 'User Type have been successfuly added'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
------------------------------------------------------
| This function deletes usergroup/type               |
| Uses ajax                                          |
| Reference: http://api.jquery.com/jquery.ajax/      |
------------------------------------------------------
*/
function DeleteUserType(userGroupId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/DeleteUserType",
        data: JSON.stringify({ userGroupId: userGroupId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                $('#mdlUserType').modal('hide');
                InitUserGroup();
                swal({
                    type: 'success',
                    text: 'User type have been successfuly deleted'
                });
            }
            else {
                $('#mdlUserType').modal('hide');
                swal({
                    type: 'success',
                    text: 'An error occured in deleting user type, please try again.'
                });
            }
        }
    })
}

/*
------------------------------------------------------
| This function logs the activity to the database    |
| Uses ajax                                          |
| Reference: http://api.jquery.com/jquery.ajax/      |
------------------------------------------------------
*/
function AddTrail(action, empId, loginName) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/AddTrail",
        data: JSON.stringify({ action: action, empId: CLDecrypt(empId), loginName: CLDecrypt(loginName) }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "1") {
                swal({
                    type: 'error',
                    text: 'error logging action'
                });
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}