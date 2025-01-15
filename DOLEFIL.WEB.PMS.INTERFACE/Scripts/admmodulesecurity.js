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
    }
    else {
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
| This functions initializes admin module security adnd runs the required functions|
| Also this initializes the event handlers such as clicks                          |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                    |
------------------------------------------------------------------------------------
*/
function InitAdmUserGroup() {
    InitUserTypeCbx();
    InitTblModule();

    $('#cbxUserGroup').on('change', function () {
        var value = $(this).val();
        InitSelectedModules(value);
    });

    $('#btnSave').on('click', function () {
        $cbxSelected = $('#cbxUserGroup').val();
        $cbxUserGroup = $('#cbxUserGroup').text();

        if ($cbxSelected == 0) {
            swal({
                type: 'error',
                text: 'Please select user type'
            });
        }
        else {
            swal({
                text: 'Are you sure you want to save updates?',
                type: 'info',
                showCancelButton: true,
                animation: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Confirm'
            }).then(function () {
                SaveChangesModules();
                AddTrail('Changed modules of ' + $cbxSelected, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
            });
        }
    });

    $('#mdlUserType').on('hidden.bs.modal', function () {
        $('#userTypeId').val('');
        $('#txtUserType').val('');
        $('#txtUserDescription').val('');
        isAdd = 1;
    });
}

/*
------------------------------------------------------------------------------------
| This functions initializes user groups into combobox and initializes user group  |
| table.                                                                           |
| The table is initialized as jquery datatable. This also uses ajax                |
| Reference: (Datatables) https://datatables.net/                                  |
|            (Ajax) http://api.jquery.com/jquery.ajax/                             |
------------------------------------------------------------------------------------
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
                $('#cbxUserGroup').append('<option value="0" selected></option>');
                for (var i = 0; i < myData.data.length; i++) {
                    $('#cbxUserGroup').append('<option value=' + myData.data[i]["ugroup_id"] + ' >' + myData.data[i]["GroupName"] + '</option>');
                }
                $('#tblUserGroup').DataTable().destroy();

                $('#tblUserGroup').DataTable({
                    scrollY: "300px",
                    scrollX: "150px",
                    bInfo: false,
                    scrollCollapse: true,
                    searching: false,
                    paging: false,
                    data: myData.data,
                    columns: [
                    {
                        data: 'GroupName'
                    },
                    {
                        data: 'description',
                        "bSortable": false
                    }
                    ],
                });
            }
            else {
                resp = 1;
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    }).done(function () {
    });
}

/*
-----------------------------------------------------------------------------------
| This function initializes the module table                                      |
| also rendered together with the table row is the toggle                         |
| The table is initialized as jquery datatable. This also uses ajax               |
| Reference: (Datatables) https://datatables.net/                                 |
-----------------------------------------------------------------------------------
*/
function InitTblModule() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAllModules",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#tblModules').DataTable({
                    scrollY: "450px",
                    scrollX: false,
                    bInfo: false,
                    scrollCollapse: true,
                    searching: false,
                    paging: false,
                    data: myData.data,
                    columns: [
                    {
                        data: 'id',
                        render: function (data, type, row, meta) {
                            var select = $('<input type="checkbox" class="switch" id="swtchStatus' + data + '"/>');
                            return select.prop("outerHTML");
                        },
                        "bSortable": false
                    },
                    {
                        data: 'name',
                        "bSortable": false
                    },
                    {
                        data: 'description',
                        "bSortable": false
                    },
                    {
                        data: 'id',
                        "visible": false
                    }
                    ],
                });

                $(".switch").bootstrapSwitch({
                    'size': 'small',
                    'animate': 'true',
                    'offColor': 'default',
                    'onColor': 'success',
                    'onText': '|',
                    'offText': '0',
                    'labelWidth': '10',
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
    });
}


/*
-----------------------------------------------------------------------------------
| This function initializes the selected modules for a user group                 |
| also rendered together with the table row is the toggle                         |
| Uses ajax                                                                       |
| Reference: http://api.jquery.com/jquery.ajax/                                   |
-----------------------------------------------------------------------------------
*/
function InitSelectedModules(userGroupId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetActiveModules",
        data: JSON.stringify({ userGroupId: userGroupId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                ResetModules();
                for (var i = 0; i < myData.data.length; i++) {
                    $('#swtchStatus' + myData.data[i]['mod_id']).bootstrapSwitch('state', true);
                }
            }
            else {
                ResetModules();
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
-----------------------------------------------------------------------------------
| This function resets the active module toggles to false                         |
| Uses ajax                                                                       |
| Reference: http://api.jquery.com/jquery.ajax/                                   |
-----------------------------------------------------------------------------------
*/
function ResetModules() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAllModules",
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                for (var i = 0; i < myData.data.length; i++) {
                    $('#swtchStatus' + myData.data[i]['id']).bootstrapSwitch('state', false);
                }
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
-----------------------------------------------------------------------------------
| This function saves all selected modules for the selected user group            |
| runs savepermodule function in a loop to save the modules one by one            |
| Uses ajax                                                                       |
| Reference: http://api.jquery.com/jquery.ajax/                                   |
-----------------------------------------------------------------------------------
*/
function SaveChangesModules() {
    $userGroupId = $('#cbxUserGroup').val();
    $errorSave = 0;
    ClearUserGroupModules($userGroupId);

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAllModules",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                for (var i = 0; i < myData.data.length; i++) {
                    if ($errorSave == 0) {
                        if ($('#swtchStatus' + myData.data[i]['id']).is(':checked')) {
                            $errorSave = SavePerModule($userGroupId, myData.data[i]['id']);
                        }
                    }
                    else {
                        swal({
                            type: 'error',
                            text: 'Error in saving, please try again.'
                        });
                        break;
                    }
                }

                if ($errorSave == 0) {
                    swal({
                        type: 'success',
                        text: 'Changes have been successfuly saved'
                    })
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
-----------------------------------------------------------------------------------
| This function clears the modules for a user group                               |
| Uses ajax                                                                       |
| Reference: http://api.jquery.com/jquery.ajax/                                   |
-----------------------------------------------------------------------------------
*/
function ClearUserGroupModules(userGroupId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/ClearUserGroupModules",
        async: false,
        data: JSON.stringify({ userGroupId: userGroupId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
-----------------------------------------------------------------------------------
| This function saves a module for a user group one at a time                     |                 
| Returns 1 if there is an error else returns 0 if successfuly                    |
| Uses ajax                                                                       |
| Reference: http://api.jquery.com/jquery.ajax/                                   |
-----------------------------------------------------------------------------------
*/
function SavePerModule(userGroupId, moduleId) {
    var resp;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SavePerModule",
        async: false,
        data: JSON.stringify({ userGroupId: userGroupId, moduleId: moduleId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                resp = 0;
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
            resp = 1;
        }
    });
    return resp;
}

/*
---------------------------------------------------
| This function logs the activity to the database |
| Uses ajax                                       |
| Reference: http://api.jquery.com/jquery.ajax/   |
---------------------------------------------------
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