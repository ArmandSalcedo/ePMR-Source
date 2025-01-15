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
            InitAdmModules();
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
-----------------------------------------------------------------------------------
| This functions initializes admin modules page runs the required functions       |
| Also this initializes the event handlers such as clicks                         |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                   |
-----------------------------------------------------------------------------------
*/
function InitAdmModules() {
    InitModules();

    $('#addNewModule').on('click', function () {
        $('#mdlModules').modal('show');
        $('#mdlTitle').text('Add Module')
        $('#btnDeleteModules').hide();
        isAdd = 1;
    });

    $('#btnCancel').on('click', function () {
        $('#mdlModules').modal('toggle');
        $('#moduleId').val('');
        $('#txtModule').val('');
        $('#txtModuleDescription').val('');
        isAdd = 1;
    });

    $('#btnSaveModules').on('click', function () {
        $filePath = $('#txtFilePath').val();
        $moduleName = $('#txtModule').val().toUpperCase();
        $moduleDescription = $('#txtModuleDescription').val();
        $isPublic = $('#cbxIsPublic').val();

        swal({
            text: 'Are you sure you want to save updates?',
            type: 'info',
            showCancelButton: true,
            animation: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            SaveModule(CLDecrypt(localStorage.getItem('pms_username')), $filePath, $moduleName, $moduleDescription, $isPublic);
            AddTrail('Saved module ' + $moduleName, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
        });
    });

    $('#btnDeleteModules').on('click', function () {
        $moduleId = $('#moduleId').val();
        swal({
            text: 'Are you sure you want to delete this module?',
            type: 'info',
            showCancelButton: true,
            animation: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            DeleteModule($moduleId);
            AddTrail('Deleted module ' + $moduleId, localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
        });
    });

    $('#mdlModules').on('hidden.bs.modal', function () {
        $('#moduleId').val('');
        $('#txtModule').val('');
        $('#txtModuleDescription').val('');
        $('#txtFilePath').val('');
        isAdd = 1;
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
}

/*
-----------------------------------------------------------------------------------
| This functions initializes the modules table and on click functions on the table|
| The table is initialized as jquery datatable. This also uses ajax               |
| Reference: (Datatables) https://datatables.net/                                 |
|            (Ajax) http://api.jquery.com/jquery.ajax/                            |
-----------------------------------------------------------------------------------
*/
function InitModules() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetModules",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {

                $('#tblModules').DataTable().destroy();

                $('#tblModules').DataTable({
                    scrollY: "300px",
                    scrollX: "250px",
                    bInfo: false,
                    scrollCollapse: true,
                    searching: false,
                    paging: false,
                    data: myData.data,
                    columns: [
                    {
                        data: 'name',
                        "bSortable": false
                    },
                    {
                        data: 'description',
                        "bSortable": false
                    },
                    {
                        data: 'path',
                        "bSortable": false
                    },
                    {
                        data: 'IsPublic',
                        "bSortable": false,
                        render: function (data, type, row, meta) {
                            if(data == '1'){
                                return 'Public module';
                            }
                            else{
                                return 'Private module';
                            }                                                        
                        }
                    }
                    ]
                });
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    }).done(function () {
        var table = $('#tblModules').DataTable();

        $('#tblModules tbody').off('click');

        $('#tblModules tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();
            $('#moduleId').val(tbData.id);
            $('#txtModule').val(tbData.name);
            $('#txtModuleDescription').val(tbData.description);
            $('#txtFilePath').val(tbData.path)
            $('#cbxIsPublic').val(tbData.IsPublic)

            $('#btnCancel').show();
            $('#btnDeleteModules').show();

            isAdd = 0;
            $('#mdlTitle').text('Update Module');
            $('#btnDeleteUserGroup').show();
            $('#mdlModules').modal('show');
        });
    });
}


/*
-------------------------------------------------
| This function saves modules into the database |
| and also re-initializes the modules table to  |
| reflect the changes in modules.               |
| Reference: http://api.jquery.com/jquery.ajax/ |
-------------------------------------------------
*/
function SaveModule(username, filePath, moduleName, moduleDescription, isPublic) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveModule",
        data: JSON.stringify({ username: username, filePath: filePath, moduleName: moduleName, moduleDescription: moduleDescription, isPublic: isPublic }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                $('#mdlModules').modal('hide');
                InitModules();
                swal({
                    type: 'success',
                    text: 'Module has been successfuly added'
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in saving module'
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
---------------------------------------------------
| This function deletes modules from the database |
| Uses ajax                                       |
| Reference: http://api.jquery.com/jquery.ajax/   |
---------------------------------------------------
*/
function DeleteModule(moduleId) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/DeleteModule",
        data: JSON.stringify({ moduleId: moduleId }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#mdlModules').modal('hide');
                swal({
                    type: 'success',
                    text: 'Module have been successfuly deleted'
                });
                InitModules();
            }
            else {
                $('#mdlModules').modal('hide');
                swal({
                    type: 'success',
                    text: 'An error occured in deleting module, please try again.'
                });
            }
        }
    })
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