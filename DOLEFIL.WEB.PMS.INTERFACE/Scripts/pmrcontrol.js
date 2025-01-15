$(document).ready(function () {
    if (localStorage.getItem("pms_userType") !== null) {
        var isGranted = CheckAccess(CLDecrypt(localStorage.getItem("pms_SID")));
        if (isGranted >= 1) {
            InitPmrControl();

            $(document).ajaxStart(function () {
                $("#loadingDiv").show();
            });

            $(document).ajaxStop(function () {
                $("#loadingDiv").hide();
            });

            $('#loadingDiv').hide();
        }
        else {
            window.location.href = "accessdenied.aspx"
        }
    }
    else {
        window.location.href = "accessdenied.aspx"
    }
});

function InitPmrControl() {
    $('#currentStatus').hide();
    GetPMRSeason();
    InitInputs();
    InitHREmail();

    $('#btnLogout').on('click', function () {
        swal({
            text: 'Are you sure you want to log-out?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            window.location.href = "/../index.aspx";
            localStorage.clear();
        })
    });

    $('#ChangeHREmail').on('click', function () {
        $('#mdlChangeHREmail').modal('show');
    });

    $('#btnSaveNewEmails').on('click', function () {
        $hr1email = $('#txtHR1Email').val();
        $hr2email = $('#txtHR2Email').val();

        swal({
            text: 'Are you sure you want to update emails?',
            type: 'info',
            showCancelButton: true,
            animation: false,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            UpdateHREmail($hr1email, $hr2email);
        });
    });


    $('#txtEvalYearCY').on('change', function(){
        var evalYear = $('#txtEvalYearCY').val();
        var appYear = 'CY'
        var reviewDates = GetReviewDates(evalYear, appYear);

        $('#txtCYReviewPeriodFrom').val(reviewDates[0]);
        $('#txtCYReviewPeriodTo').val(reviewDates[1]);
        $('#txtCYDueDate').val(reviewDates[2]);
    });

    $('#txtEvalYearMY').on('change', function(){
        var evalYear = $('#txtEvalYearMY').val();
        var appYear = 'MY'
        var reviewDates = GetReviewDates(evalYear, appYear);

        $('#txtMYReviewPeriodFrom').val(reviewDates[0]);
        $('#txtMYReviewPeriodTo').val(reviewDates[1]);
        $('#txtMYDueDate').val(reviewDates[2]);
    });

    $('#txtEvalYearNY').on('change', function(){
        var evalYear = $('#txtEvalYearNY').val();
        var appYear = 'NY'
        var reviewDates = GetReviewDates(evalYear, appYear);

        $('#txtNYReviewPeriodFrom').val(reviewDates[0]);
        $('#txtNYReviewPeriodTo').val(reviewDates[1]);
        $('#txtNYDueDate').val(reviewDates[2]);
    });

}
    


function OpenPMR(evalYear, appYear, reviewDateFrom, reviewDateTo, dueDate) {
    $.ajax({
        type: "POST",
        url: "/Service/Portal.asmx/OpenPMR",
        data: JSON.stringify({ evalYear: evalYear, appYear: appYear, reviewDateFrom: reviewDateFrom, reviewDateTo: reviewDateTo, dueDate: dueDate }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData == '1') {
                swal({
                    type: 'success',
                    text: 'PMR successfuly opened'
                }).then(function () {
                    GetPMRSeason();
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in opening PMR'
                });
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function ClosePMR() {
    $.ajax({
        type: "POST",
        url: "/Service/Portal.asmx/ClosePMR",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData == '1') {
                swal({
                    type: 'success',
                    text: 'PMR successfuly closed'
                }).then(function () {
                    GetPMRSeason();
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in opening PMR'
                });
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function InitInputs() {
    var currentDate = new Date()
    var year = currentDate.getFullYear();

    for (i = 2016; i < 2200; i++) {
        $('#txtEvalYearCY').append('<option value="' + i + '">' + i + '</option> ');
        $('#txtEvalYearMY').append('<option value="' + i + '">' + i + '</option> ');
        $('#txtEvalYearNY').append('<option value="' + i + '">' + i + '</option> ');
    }

    $('#txtEvalYearCY').val(year);
    $('#txtEvalYearMY').val(year);
    $('#txtEvalYearNY').val(year);


    $(".txtdatepicker").datepicker({
        changeMonth: true,
        changeYear: true
    });

    $('#btnClosePMR').on('click', function () {
        swal({
            text: 'Are you sure you want to close PMR?',
            type: 'info',
            showCancelButton: true,
            animation: false,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            ClosePMR();
            AddTrail('Closed PMR', localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
        });
    });

    $('#btnOpenClosingYear').on('click', function () {
        $evalYear = $('#txtEvalYearCY').val();
        $reviewDateFrom = $('#txtCYReviewPeriodFrom').val();
        $reviewDateTo = $('#txtCYReviewPeriodTo').val();
        $dueDate = $('#txtCYDueDate').val();
        $appYear = 'CY';

        if ($evalYear != '' && $reviewDateFrom != '' && $reviewDateTo != '' && $dueDate != '') {
            swal({
                text: 'Are you sure you want to open year end review?',
                type: 'info',
                showCancelButton: true,
                animation: false,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Confirm'
            }).then(function () {
                InitNewYearHeader($evalYear);
                OpenPMR($evalYear, $appYear, $reviewDateFrom, $reviewDateTo, $dueDate);
                AddTrail('Opened PMR Year End Review ' + $evalYear, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
            });
        }
        else {
            swal({
                text: 'Please complete inputs',
                type: 'error'
            });
        }
    });

    $('#btnOpenMidYear').on('click', function () {
        $evalYear = $('#txtEvalYearMY').val();
        $reviewDateFrom = $('#txtMYReviewPeriodFrom').val();
        $reviewDateTo = $('#txtMYReviewPeriodTo').val();
        $dueDate = $('#txtMYDueDate').val();
        $appYear = 'MY';

        if ($evalYear != '' && $reviewDateFrom != '' && $reviewDateTo != '' && $dueDate != '') {
            swal({
                text: 'Are you sure you want to open mid year review?',
                type: 'info',
                showCancelButton: true,
                animation: false,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Confirm'
            }).then(function () {
                InitNewYearHeader($evalYear);
                OpenPMR($evalYear, $appYear, $reviewDateFrom, $reviewDateTo, $dueDate);
                AddTrail('Opened PMR Mid-Year Review ' + $evalYear, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
            });
        }
        else {
            swal({
                text: 'Please complete inputs',
                type: 'error'
            });
        }
    });

    $('#btnOpenNewYear').on('click', function () {
        $evalYear = $('#txtEvalYearNY').val();
        $reviewDateFrom = $('#txtNYReviewPeriodFrom').val();
        $reviewDateTo = $('#txtNYReviewPeriodTo').val();
        $dueDate = $('#txtNYDueDate').val();
        $appYear = 'NY';

        if ($evalYear != '' && $reviewDateFrom != '' && $reviewDateTo != '' && $dueDate != '') {
            swal({
                text: 'Are you sure you want to open new year review?',
                type: 'info',
                showCancelButton: true,
                animation: false,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Confirm'
            }).then(function () {
                InitNewYearHeader($evalYear);
                OpenPMR($evalYear, $appYear, $reviewDateFrom, $reviewDateTo, $dueDate);
                AddTrail('Opened PMR Start of Itochu Year Review ' + $evalYear, localStorage.getItem("pms_empId"), localStorage.getItem('pms_username'));
            });
        }
        else {
            swal({
                text: 'Please complete inputs',
                type: 'error'
            });
        }
    });
}

function InitNewYearHeader(evalYear) {
    $.ajax({
        type: "POST",
        url: "/Service/Portal.asmx/InitNewYearHeader",
        data: JSON.stringify({ evalYear: evalYear }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData != '1') {
                swal({
                    type: 'error',
                    text: 'An error occured in initializing pmr for year ' + evalYear
                })
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function InitHREmail() {
    var ccHrEmail = GetHRAddress();

    $('#txtHR1Email').val(ccHrEmail[0]);
    $('#txtHR2Email').val(ccHrEmail[1]);
}

function UpdateHREmail(hr1email, hr2email) {
    $.ajax({
        type: "POST",
        url: "/Service/Portal.asmx/UpdateHREmail",
        data: JSON.stringify({ hr1email: hr1email, hr2email: hr2email }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData != '1') {
                swal({
                    type: 'error',
                    text: 'An error occured in initializing pmr for year ' + evalYear
                });
            }
            else {
                swal({
                    type: 'success',
                    text: 'HR email successfuly updated'
                });
                $('#mdlChangeHREmail').modal('hide');
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function GetReviewInfo() {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetReviewInfo",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                if(CLDecrypt(localStorage.getItem("pms_appYear")) == 'NY'){
                    $('#txtNYReviewPeriodFrom').val(moment(myData.data[0]["ReviewDateFrom"]).format('MM/DD/YYYY'));
                    $('#txtNYReviewPeriodTo').val(moment(myData.data[0]["ReviewDateTo"]).format('MM/DD/YYYY'));
                    $('#txtNYDueDate').val(moment(myData.data[0]["DueDate"]).format('MM/DD/YYYY'));
                }
                else if(CLDecrypt(localStorage.getItem("pms_appYear")) == 'MY'){
                    $('#txtMYReviewPeriodFrom').val(moment(myData.data[0]["ReviewDateFrom"]).format('MM/DD/YYYY'));
                    $('#txtMYReviewPeriodTo').val(moment(myData.data[0]["ReviewDateTo"]).format('MM/DD/YYYY'));
                    $('#txtMYDueDate').val(moment(myData.data[0]["DueDate"]).format('MM/DD/YYYY'));
                }
                else if(CLDecrypt(localStorage.getItem("pms_appYear")) == 'CY'){
                    $('#txtCYReviewPeriodFrom').val(moment(myData.data[0]["ReviewDateFrom"]).format('MM/DD/YYYY'));
                    $('#txtCYReviewPeriodTo').val(moment(myData.data[0]["ReviewDateTo"]).format('MM/DD/YYYY'));
                    $('#txtCYDueDate').val(moment(myData.data[0]["DueDate"]).format('MM/DD/YYYY'));
                }
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function GetPMRSeason(){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetPMRSeason",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.status == "1") {

                $('#tblPMRStatus').DataTable().destroy();
                $('#tblPMRStatus').DataTable({
                    scrollY: "200px",
                    scrollX: "150px",
                    scrollCollapse: true,
                    paging: false,
                    bInfo: false,
                    searching: true,
                    data: myData.data,
                    columns: [
                    { data: 'evalyear',
                      "width":"10px" },
                    { data: 'status',
                      render: function(data,type,row){
                        if(data == 'OPENED'){
                            return '<label style="color:green;"> OPEN</label>';
                        }
                        else{
                            return '<label style="color:red;">CLOSED</label>';
                        }
                      },
                      "width":"10px"
                    },
                    {
                      data: 'IsRecentlyClosed',
                      render: function(data,type,row){
                        if(data == '1'){
                            return '<label style="color:green;">Yes</label>';
                        }
                        else{
                            return '<label style="color:red;">No</label>';
                        }
                      },
                      "width":"10px"
                    },

                    { data: 'ReviewDateFrom',
                      render: function(data,type,row){
                        return moment(data).format('MM/DD/YYYY')
                      } 
                    },
                    { data: 'ReviewDateTo',
                      render: function(data,type,row){
                        return moment(data).format('MM/DD/YYYY')
                      } 
                    },
                    { data: 'DueDate',
                      render: function(data,type,row){
                      return moment(data).format('MM/DD/YYYY')
                      } 
                    },
                    {
                        data: 'AppYear',
                        render: function (data, type, row) {
                            if(data === undefined || data === null){
                                return '';
                            }
                            else if(data == 'CY'){
                                return 'Year End';
                            }
                            else if(data == 'MY'){
                                return 'Mid-Year';
                            }
                            else if(data == 'NY'){
                                return 'New Year';
                            }
                        }
                    }                   
                    ],
                });

                $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
            }
            else {
                alert("Failed to retrieve list");
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
}

function GetReviewDates(evalYear, appYear){
    var reviewDates = new Array();

    $.ajax({
        type: "POST",
        async: false,
        url: "/../Service/Portal.asmx/GetReviewDates",
        data: JSON.stringify({ evalYear: evalYear, appYear: appYear }),
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                reviewDates[0] = moment(myData.data[0]['ReviewDateFrom']).format('MM/DD/YYYY');
                reviewDates[1] = moment(myData.data[0]['ReviewDateTo']).format('MM/DD/YYYY');
                reviewDates[2] = moment(myData.data[0]['DueDate']).format('MM/DD/YYYY');
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\nstatus: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
    
    return reviewDates;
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