$(document).ready(function () {
    if (localStorage.getItem("pms_empId") === null) {
        window.location.href = "/Forms/accessdenied.aspx";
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
            window.location.href = "/Forms/accessdenied.aspx";
        }
    }

});

function InitAdmUser() {
    
    $('#AdminMenu').hide();

    $(".txtdatepicker").datepicker({
        changeMonth: true,
        changeYear: true
    });

    $('#btnGenerateLogs').on('click', function(){
        var fromDate = $('#txtDateFrom').val();
        var toDate = $('#txtDateTo').val();

        InitLogs(fromDate, toDate);
    });
}

function InitLogs(fromDate, toDate) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetActivityLogs",
        data: JSON.stringify({ fromDate: fromDate, toDate: toDate }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {
                $('#tblLogs').DataTable().destroy();

                $('#tblLogs').DataTable({
                 dom: 'Bfrtip',
                 buttons: [  
                    {
                        extend:    'excelHtml5',
                        text:      '<i class="fa fa-file-excel-o"></i>',
                        titleAttr: 'Excel',
                        title: 'PMR Logs ' + moment().format('MM-DD-YYYY')
                    }
                 ],
                    scrollY: "500px",
                    scrollX: true,
                    scrollCollapse: true,
                    paging: false,
                    bInfo: false,
                    data: myData.data,
                    columns: [
                    {
                        data: 'SamAccountName'
                    },
                    {
                        data: 'EmpID'
                    },
                    {
                        data: 'LoginName'
                    },
                    {
                        data: 'Action'
                    },              
                    {
                        data:'LastUpdateDate',
                        render: function(data, type, row, meta){
                           return moment(data).format('MM/DD/YYYY - hh:mm:ss a'); 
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

