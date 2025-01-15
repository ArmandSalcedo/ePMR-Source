
/*
-----------------------------------------------------------------------------------
| This function follows security module checking if the user has rights to access |
| this page else redirects to access denied                                       |
| Uses local storage                                                              |
| reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage |
-----------------------------------------------------------------------------------
*/
$(document).ready(function () {
    if(localStorage.getItem("pms_empId") === null){
        window.location.href = "/Forms/accessdenied.aspx";
    }
    else{
        var isGranted = CheckAccess(CLDecrypt(localStorage.getItem("pms_SID")));
        if(isGranted >= 1){
            $(document).ajaxStart(function () {
                $("#loadingDiv").show();
            });

            $(document).ajaxStop(function () {
                setTimeout(function () {
                    $("#loadingDiv").hide();
                }, 1000)
            });
            InitCompetencyModules();

            var isAdd = 1;
        }
        else{
            window.location.href = "/Forms/accessdenied.aspx";
        }
    }
});

/*
------------------------------------------------------------------------------------
| This functions initializes competency modules and runs the required functions    |
| Also this initializes the event handlers such as clicks                          |
| Reference: https://jquery.com/   or http://api.jquery.com/on/                    |
------------------------------------------------------------------------------------
*/
function InitCompetencyModules() {
    $('#addNewCompetency').on('click', function () {
        $('#competencyId').val('');
        $('#txtCompetencyName').val('');
        $('#txtCompetencyDesc').val('');
        $('#cbxCompetencyType').val('CV');
        $('#mdlCompetency').modal('show');
        $('#mdlTitle').text("Add Competency")
        $('#btnDeleteRecord').hide();
        isAdd = 1;
    });

    $('#btnCancel').on('click', function () {
        $('#mdlCompetency').modal('toggle');

        $('#competencyId').val('');
        $('#txtCompetencyName').val('');
        $('#txtCompetencyDesc').val('');
        $('#cbxCompetencyType').val('CV');

        isAdd = 1;
    });

    $('#btnSave').on('click', function () {
        $competencyId = $('#competencyId').val();
        $competencyName = $('#txtCompetencyName').val();
        $competencyDesc = $('#txtCompetencyDesc').val();
        $competencyType = $('#cbxCompetencyType').val();

        if (isAdd == 1) {

            if($competencyName != '' && $competencyDesc != ''){
                swal({
                text: 'Are you sure you want to add this competency?',
                type: 'info',
                showCancelButton: true,
                animation: false,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Confirm'
            }).then(function () {
                AddCompetency($competencyType, $competencyName, $competencyDesc);
                AddTrail('Added competency ' + $competencyName, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
            });
            }
            else{
                swal({
                    type: 'error',
                    text: 'Please input the required fields'
                });
            }
        }
        else {

            if($competencyName != '' && $competencyDesc != ''){
                swal({
                text: 'Are you sure you want to update this competency?',
                type: 'info',
                showCancelButton: true,
                animation: false,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Confirm'
            }).then(function () {
                UpdateCompetency($competencyId, $competencyType, $competencyName, $competencyDesc);
                AddTrail('Updated competency id: ' + $competencyId, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
            });
            }
            else{
               swal({
                    type: 'error',
                    text: 'Please input the required fields'
                });
            }
        }
    });

    $('#btnDeleteRecord').on('click', function(){
        $competencyId = $('#competencyId').val();

        swal({
            text: 'Are you sure you want to delete this competency?',
            type: 'info',
            showCancelButton: true,
            animation: false,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            DeleteComptency($competencyId);
            AddTrail('Deleted competency id: ' + $competencyId, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
        });
    });

    
    InitTblCompetency();
}

/*
------------------------------------------------------------------------------------
| This functions initializes the user group table                                  |
| The table is initialized as jquery datatable. This also uses ajax                |
| Reference: (Datatables) https://datatables.net/                                  |
|            (Ajax) http://api.jquery.com/jquery.ajax/                             |
------------------------------------------------------------------------------------
*/
function InitTblCompetency() {
    $('#tblCompetencies').DataTable().destroy();

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAllCompetencies",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#tblCompetencies').DataTable().destroy();

                $('#tblCompetencies').DataTable({
                    scrollY: "400px",
                    scrollX: "250px",
                    paging: false,
                    bInfo: false,
                    scrollCollapse: true,
                    data: myData.data,
                    columns: [
                    {
                        data: 'CompetencyType',
                        render: function (data, type, row) {
                            if (data == 'L') {
                                return 'Leadership';
                            }
                            else {
                                return 'Core Values';
                            }
                        },
                        "bSortable": false
                    },

                    {
                        data: 'CompetencyName',
                        "bSortable": false
                    },
                    {
                        data: 'CompetencyDesc',
                        "bSortable": false
                    },
                    {
                        data: 'CompetencyID',
                        "visible": false
                    },
                    ],
                });
            }
            else {
                alert("Failed to retrieve list");
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    })

    .done(function () {
        var table = $('#tblCompetencies').DataTable();

        $('#tblCompetencies tbody').off('click');

        $('#tblCompetencies tbody').on('click', 'tr', function () {
            var tbData = table.row(this).data();
            $('#competencyId').val(tbData.CompetencyID);
            $('#txtCompetencyName').val(tbData.CompetencyName);
            $('#txtCompetencyDesc').val(tbData.CompetencyDesc);
            $('#cbxCompetencyType').val(tbData.CompetencyType);

            isAdd = 0;
            $('#mdlTitle').text('Update Competency Details');
            $('#mdlCompetency').modal('show');
            $('#btnDeleteRecord').show();
        });
    });
}

/*
------------------------------------------------------
| This function adds a competency                    |
| Uses ajax                                          |
| Reference: http://api.jquery.com/jquery.ajax/      |
------------------------------------------------------
*/
function AddCompetency(competencyType, competencyName, competencyDesc) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/AddCompetency",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify({ competencyType: competencyType, competencyName: competencyName, competencyDesc: competencyDesc }),
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                swal({
                    type: "success",
                    text: "Competency Successfully Added"
                });
                InitTblCompetency();
            }
            else {
                swal({
                    type: "error",
                    text: "Adding unsuccessful, please try again."
                })
            }

            $('#mdlCompetency').modal('hide');
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
------------------------------------------------------
| This function updates a competency                 |
| Uses ajax                                          |
| Reference: http://api.jquery.com/jquery.ajax/      |
------------------------------------------------------
*/
function UpdateCompetency(competencyId, competencyType, competencyName, competencyDesc) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/UpdateCompetency",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify({ competencyId: competencyId, competencyType: competencyType, competencyName: competencyName, competencyDesc: competencyDesc }),
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == "1") {
                swal({
                    type: "success",
                    text: "Competency Successfully Added"
                })

                InitTblCompetency();
            }
            else {
                swal({
                    type: "error",
                    text: "Updating unsuccessful, please try again."
                })
            }

            $('#mdlCompetency').modal('hide');
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

/*
------------------------------------------------------
| This function deletes a competency                 |
| Uses ajax                                          |
| Reference: http://api.jquery.com/jquery.ajax/      |
------------------------------------------------------
*/
function DeleteComptency(competencyId){
    $.ajax({
        type: "POST",
        url:"/../Service/Portal.asmx/DeleteCompetency",
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify({competencyId: competencyId }),
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                swal({
                    type: "success",
                    text: "Competency have been successfully deleted"
                });

                InitTblCompetency();

            }
            else {
                swal({
                    type: "error",
                    text: "Deleting unsuccessful, please try again."
                });
            }

            $('#mdlCompetency').modal('hide');
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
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
            if (myData == "0") {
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