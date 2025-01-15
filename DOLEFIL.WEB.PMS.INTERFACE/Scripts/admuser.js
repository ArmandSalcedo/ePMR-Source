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
            $(document).ajaxStart(function () {
                $("#loadingDiv").show();
            });

            $(document).ajaxStop(function () {
                $("#loadingDiv").hide();
            });

            InitAdmUser();
        }
        else {
            window.location.href = "/Forms/accessdenied1.aspx";
        }
    }

});

/*
------------------------------------------------------------------------------------
| This functions initializes admin users and runs the required functions           |
| Also this initializes the event handlers such as clicks                          |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                    |
------------------------------------------------------------------------------------
*/
function InitAdmUser() {
    InitEmployee();
    InitUserTypeCbx();

    $('#mdlADUser').on('shown.bs.modal', function (e) {
        $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
    });

    if ($('#radioWithAD').prop('checked') == true) {
        $('#wAD').show();
        $('#wAD2').show();
        $('#woAD').hide();
        $('#txtFirstName').prop('readonly', true);
        $('#txtLastName').prop('readonly', true);
    }
    else {
        $('#wAD').hide();
        $('#wAD2').hide();
        $('#woAD').show();
        $('#txtFirstName').prop('readonly', false);
        $('#txtLastName').prop('readonly', false);
    }



    $('#radioWithAD').on('change', function () {
        if ($('#radioWithAD').prop('checked') == true) {
            $('#wAD').show();
            $('#wAD2').show();
            $('#woAD').hide();
            $('#txtFirstName').prop('readonly', true);
            $('#txtLastName').prop('readonly', true);
            $('#txtUsername').prop('readonly', true);
        }
        else {
            $('#wAD').hide();
            $('#wAD2').hide();
            $('#woAD').show();
            $('#txtFirstName').prop('readonly', false);
            $('#txtLastName').prop('readonly', false);
            $('#txtUsername').prop('readonly', false);
        }
    });

    $('#radioWithoutAD').on('change', function () {
        if ($('#radioWithAD').prop('checked') == true) {
            $('#wAD').show();
            $('#wAD2').show();
            $('#woAD').hide();
            $('#txtFirstName').prop('readonly', true);
            $('#txtLastName').prop('readonly', true);
            $('#txtUsername').prop('readonly', true);
        }
        else {
            $('#wAD').hide();
            $('#wAD2').hide();
            $('#woAD').show();
            $('#txtFirstName').prop('readonly', false);
            $('#txtLastName').prop('readonly', false);
            $('#txtUsername').prop('readonly', false);
        }
    });

    $('#btnCancel').on('click', function () {
        $('#mdlUser').modal('hide');
    });

    $('#btnSave').on('click', function () {
        $SID = $('#txtMdlSID').val();
        $userName = $('#txtMdlUsername').val();
        $firstName = $('#txtEmpFirstName').val();
        $lastName = $('#txtEmpLastName').val();
        $userGroup = $('#cbxUserGroup').val();
        $empId = $('#empId').val();

        swal({
            text: 'Are you sure you want to save updates?',
            type: 'info',
            showCancelButton: true,
            animation: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            UpdateEmployeeAccess($SID, $userName, $firstName, $lastName, $userGroup, $empId);
            AddTrail('Updated access of ' + $empId, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
        });
    });

    $('#btnSearchAd').on('click', function () {
        $username = $('#txtSearch').val();

        if ($username == '') {
            swal({
                type: 'error',
                text: 'Please input username first'
            });
        }
        else {
            InitAdUsers($username);
        }
    });

    $('#btnSaveUser').on('click', function () {
        $SID = $('#txtSID').val();
        $username = $('#txtUsername').val();
        $firstName = $('#txtFirstName').val();
        $lastName = $('#txtLastName').val();
        $userGroup = $('#cbxUserGroup1').val();
        $empId = $('#txtEmpId').val();
        $password = $('#txtPassword').val();

        swal({
            text: 'Are you sure you want save this user?',
            type: 'info',
            showCancelButton: true,
            animation: false,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            if ($('#radioWithAD').prop('checked') == true) {
                if ($SID != '' && $username != '' && $userGroup != '') {
                    SaveUserAccount($SID, $username, $firstName, $lastName, $userGroup, $empId, CLDecrypt(localStorage.getItem('pms_username')));
                    AddTrail('Created user account for ' + $username, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
                }
                else {
                    swal({
                        type: 'error',
                        text: 'Please select user first and select user type before saving'
                    });
                }
            }
            else {
                if ($empId != '' && $username != '' && $firstName != '' && $lastName != '' && $userGroup != '') {
                    SaveUserAccountNoAD($empId, $username, $firstName, $lastName, $userGroup, $password, CLDecrypt(localStorage.getItem('pms_username')));
                    AddTrail('Created user account for ' + $username, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
                }
                else {
                    swal({
                        type: 'error',
                        text: 'Please fill in the required inputs'
                    });
                }
            }
        });
    });

    $('#btnDelete').on('click', function () {
        $SID = $('#txtMdlSID').val();
        swal({
            text: 'Are you sure you want to delete this user?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            DeleteUser($SID);
        });
    });

    $('#btnResetPassword').on('click', function () {
        $SID = $('#txtMdlSID').val();
        swal({
            text: 'Are you sure you want to reset password of this user?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            ResetPassword($SID);
        });
    })
}

/*
-----------------------------------------------------------------------------------
| This function initializes employees table                                        |
| The table is initialized as jquery datatable. This also uses ajax                |
| Reference: (Datatables) https://datatables.net/                                  |
|            (Ajax) http://api.jquery.com/jquery.ajax/                             |
-----------------------------------------------------------------------------------
*/
function InitEmployee() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetEmployeesAccess",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#tblEmployee').DataTable().destroy();

                $('#tblEmployee').DataTable({
                 dom: 'Bfrtip',
                 buttons: [  
                    {
                        extend:    'excelHtml5',
                        text:      '<i class="fa fa-file-excel-o"></i>',
                        titleAttr: 'Excel',
                        title: 'PMR Users ' + moment().format('MM-DD-YYYY')
                    }
                 ],
                    scrollY: "250px",
                    scrollX: true,
                    scrollCollapse: true,
                    paging: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        data: 'sID',
                        "bSortable": false
                    },
                    {
                        data: 'EmpID',
                        "bSortable": false
                    },
                    {
                        data: 'uname',
                        "bSortable": false
                    },
                    {
                        data: 'FirstName',
                        "bSortable": false
                    },
                    {
                        data: 'LastName',
                        "bSortable": false
                    },
                    {
                        data: 'GroupName',
                        "bSortable": false
                    },
                    {
                        data:'isWithoutAd',
                        render: function (data, type, row, meta) {
                            if(data == 1){
                                return "without AD";
                            }
                            else{
                                return "with AD";
                            }
                        }
                    },
                    {
                        data:'LastLogon',
                        render: function(data, type, row, meta){
                           return moment(data).format('MMMM Do YYYY, h:mm:ss a'); 
                        },
                        "bSortable": false
                    },
                    {
                        data:'LastLogout',
                        render: function(data, type, row, meta){
                           return moment(data).format('MMMM Do YYYY, h:mm:ss a'); 
                        },
                        "bSortable": false
                    }
                    ],
                });

                $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
            }
            else {
                swal({
                    type: 'error',
                    text: 'Failed to retrieve modules'
                })
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    }).done(function () {
        var table = $('#tblEmployee').DataTable();

        $('#tblEmployee tbody').off('click');

        $('#tblEmployee tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();
            $('#empId').val(tbData.EmpID);
            $('#txtMdlSID').val(tbData.sID);
            $('#txtMdlUsername').val(tbData.uname);
            $('#txtEmpFirstName').val(tbData.FirstName);
            $('#txtEmpLastName').val(tbData.LastName)
            $('#cbxUserGroup').val(tbData.UserGroup);
            $('#mdlUser').modal('show')
        });
    });
}

/*
------------------------------------------------------
| This function initializes user group combobox      |
| Uses ajax                                          |
| Reference: http://api.jquery.com/jquery.ajax/      |
------------------------------------------------------
*/
function InitUserTypeCbx() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAllUserGroups",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#cbxUserGroup').children('option').remove();

                for (var i = 0; i < myData.data.length; i++) {
                    $('#cbxUserGroup').append('<option value=' + myData.data[i]["ugroup_id"] + ' >' + myData.data[i]["GroupName"] + '</option>');
                }

                $('#cbxUserGroup1').children('option').remove();

                for (var i = 0; i < myData.data.length; i++) {
                    $('#cbxUserGroup1').append('<option value=' + myData.data[i]["ugroup_id"] + ' >' + myData.data[i]["GroupName"] + '</option>');
                }
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    });
}

/*
------------------------------------------------------
| This function initializes user group combobox      |
| Uses ajax                                          |
| Reference: http://api.jquery.com/jquery.ajax/      |
------------------------------------------------------
*/
function UpdateEmployeeAccess(SID, userName, firstName, lastName, userGroup, empId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdateEmployeeAccess",
        data: JSON.stringify({ SID: SID, userName: userName, firstName: firstName, lastName: lastName, userGroup: userGroup, empId: empId}),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                $('#mdlUser').modal('hide');
                swal({
                    type: 'success',
                    text: 'Updates successfully have successfully saved.'
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in updating user record, please try again.'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    }).done(function () {
        InitEmployee();
    });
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

/*
---------------------------------------------------------------------
| This function initializes ad users table                          |
| The table is initialized as jquery datatable. This also uses ajax |
| Reference: (Datatables) https://datatables.net/                   |
|            (Ajax) http://api.jquery.com/jquery.ajax/              |
---------------------------------------------------------------------
*/
function InitAdUsers(username) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/getAdUsers",
        data: JSON.stringify({ userid: username }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            $('#tblAdUsers').DataTable().destroy();

           var table = $('#tblAdUsers').DataTable({
                scrollY: "200px",
                scrollX: true,
                scrollCollapse: true,
                paging: false,
                bInfo: false,
                searching: false,
                data: myData,
                columns: [
                {
                    data: 'SID',
                    "bSortable": false
                },
                {
                    data: 'UserName',
                    "bSortable": false
                },
                {
                    data: 'FullName',
                    "bSortable": false,
                    render: function (data, type, row, meta) {

                            var nameArray = data.split(",");
                            nameArray[0] = nameArray[0].trim();
                            return nameArray[0];
                    }
                },
                {
                    data: 'FullName',
                    "bSortable": false,
                    render: function (data, type, row, meta) {

                            var nameArray = data.split(",");
                            nameArray[1] = nameArray[1].trim();
                            return nameArray[1];
                        }
                },
                {
                    data: 'AcctStatus',
                    "bSortable": false
                },
                {
                    data: 'PwdExpDate',
                    "bSortable": false
                }
                ],
            });

           console.log(table.rows(0).data());



            $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    }).done(function () {
        $('#mdlADUser').modal('show');

        var table = $('#tblAdUsers').DataTable();

        $('#tblAdUsers tbody').off('click');

        $('#tblAdUsers tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();
            var nameArray = tbData.FullName.split(",");
            nameArray[0] = nameArray[0].trim();
            nameArray[1] = nameArray[1].trim();

            $('#txtSID').val(tbData.SID);
            $('#txtUsername').val(tbData.UserName);
            $('#txtFirstName').val(nameArray[0]);
            $('#txtLastName').val(nameArray[1]);
            $('#mdlADUser').modal('hide');
        });
    });
}


/*
----------------------------------------------------------
| This function saves a user account with ad             |
| uses ajax                                              |
| Reference: (Ajax) http://api.jquery.com/jquery.ajax/   |
----------------------------------------------------------
*/
function SaveUserAccount(SID, username, firstName, lastName, userGroup, empId, createdBy) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveUserAccount",
        data: JSON.stringify({ SID: SID, username: username, firstName: firstName, lastName: lastName, userGroup: userGroup, empId: empId, createdBy: createdBy}),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                $('#mdlUser').modal('hide');
                swal({
                    type: 'success',
                    text: 'User have been successfully added.'
                });
            }
            else if (myData == "2") {
                swal({
                    type: 'error',
                    text: 'User already exists'
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in adding user, please try again.'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    }).done(function () {
        InitEmployee();
    });
}

/*
----------------------------------------------------------
| This function saves a user account without ad          |
| uses ajax                                              |
| Reference: (Ajax) http://api.jquery.com/jquery.ajax/   |
----------------------------------------------------------
*/
function SaveUserAccountNoAD(empId, username, firstName, lastName, userGroup, password, createdBy) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveUserAccountNoAD",
        data: JSON.stringify({ sid: MD5HASH(empId), username: username, empId: empId, firstName: firstName, lastName: lastName, userGroup: userGroup, password: CLEncrypt(password), createdBy: createdBy}),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                $('#mdlUser').modal('hide');
                swal({
                    type: 'success',
                    text: 'User have been successfully added.'
                });
            }
            else if (myData == "2") {
                swal({
                    type: 'error',
                    text: 'User already exists'
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in adding user, please try again.'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    }).done(function () {
        InitEmployee();
    });
}

/*
----------------------------------------------------------
| This function deletes a users                          |
| uses ajax                                              |
| Reference: (Ajax) http://api.jquery.com/jquery.ajax/   |
----------------------------------------------------------
*/
function DeleteUser(SID) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/DeleteUser",
        data: JSON.stringify({ sid: SID }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                $('#mdlUser').modal('hide');
                swal({
                    type: 'success',
                    text: 'User have been successfully deleted.'
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in deleting user, please try again.'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    }).done(function () {
        InitEmployee();
    });
}

/*
----------------------------------------------------------
| This function resets a user password                   |
| uses ajax                                              |
| Note: No need to use this anymore. People without AD   |
| uses the excel version ;)                              |
| Reference: (Ajax) http://api.jquery.com/jquery.ajax/   |
----------------------------------------------------------
*/
function ResetPassword(sid) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/ResetPassword",
        data: JSON.stringify({ sid: sid }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                $('#mdlUser').modal('hide');
                swal({
                    type: 'success',
                    text: 'User password have been set to default "changeme".'
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in resetting user password, please try again.'
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    });
}