$(document).ready(function () {
    var currentTime = new Date();
    var h = currentTime.getHours();
    var m = currentTime.getMinutes();
    var s = currentTime.getSeconds();

    if (h == localStorage.getItem("hrs") && m == localStorage.getItem("min") && localStorage.getItem("sec") == s) {
        $("status").innerHTML = "Time is up!";
        $('#btnLogout').click();
        setInterval(function () {
            $('.swal2-confirm').click();
            localStorage.clear();
        }, 1000);
    } 

    $currentSitePage = window.location.pathname.toUpperCase();
    EditAccess();

    const d = new Date();
    let year = d.getFullYear();
    for (var i = year; i >= 2016; i--) {
        $('#txtSearchEvalYear').append('<option value="' + i + '">' + i + '</option> ');
    }

    if (localStorage.getItem('pms_userType') !== null && (CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'HR' || CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'HR2')) {
        $("#txtempidrec").css("display", "block");
        $("#txtempidrec").val(CLDecrypt(localStorage.getItem("pms_empId")));
        $("#btnBrowse").css("display", "block");
    }

    if($currentSitePage == '/FORMS/CYREVIEW.ASPX' || $currentSitePage == '/FORMS/MYREVIEW.ASPX' || $currentSitePage == '/FORMS/NYREVIEW.ASPX'){
        $('#cbxSystemMaintenance').hide();
        $('#PMSMenu').hide();
        $('#UserMenu').hide();

        if($currentSitePage == '/FORMS/CYREVIEW.ASPX'){
            $('#PMRTitle').text('PMR - Year End Review');
        }
        else if($currentSitePage == '/FORMS/MYREVIEW.ASPX'){
            $('#PMRTitle').text('PMR - Mid Year Review');
        }
        else{
            $('#PMRTitle').text('PMR - New Year Review');
        }
    }

    else{
      
        InitSiteMaster();
    }


    $("#btnMyRecords").click(function () {
        $('#pmrRecords').modal('show');
    });

    
    $("#btnMyTeam").click(function () {

        var myFormData = {
            EvalYear: CLDecrypt(localStorage.getItem("pms_evalYear")),
            EmpId: CLDecrypt(localStorage.getItem("pms_empId"))
        };

        var jsonObj = JSON.stringify(myFormData);
        $.ajax({
            type: "POST",
            async: false,
            url: "/../Service/Portal.asmx/GetTeam",
            dataType: "json",
            data: jsonObj,
            contentType: "application/json; charset=utf-8",
            //dataType: "json",
            success: function (data) {
                var myData = JSON.parse(data.d);
                var tableHeaders = "";
                $.each(myData.columns, function (i, val) {
                    tableHeaders += "<th>" + val + "</th>";
                });

                $("#tableTeam").empty();
                $("#tableTeam").append('<table id="displayTeam" class="table table-sm table-bordered table-hover responsive nowrap" cellspacing="0" width="100%"><thead><tr>' + tableHeaders + '</tr></thead></table>');

                $("#displayTeam").dataTable({
                    //dom: 'flrtip',
                    //dom: 'rt',
                    dom: 'Bfrtip',
                    buttons: ['csv', 'excel'],
                    data: myData.dt,
                    paging: true,
                    searching: false,
                    order: []
                });

            },
            error: function (request, status, error) {
                alert(request.responseText);
            },
        });

        $('#mdlTeamStatus').modal('show');
    });


    $('#txtSearchEvalYear').keypress(function (e) {
        var key = e.which;
        if (key == 13)  // the enter key code
        {
            $('input[id = btnFindPMR]').click();
            return false;
        }
    });

    $('#btnFindPMR').on('click', function () {
        var myFormData = {
            "EvalYear": $("#txtSearchEvalYear").val(),
            "EmpId": ($("#txtempidrec").val() !== "") ? $("#txtempidrec").val() : $("#txtEmpId").val()
        };
        var jsonObj = JSON.stringify(myFormData);
        $.ajax({
            type: "POST",
            async: false,
            url: "/../Service/Portal.asmx/GetPMRRecords",
            dataType: "json",
            data: jsonObj,
            contentType: "application/json; charset=utf-8",
            //dataType: "json",
            success: function (data) {
                var myData = JSON.parse(data.d);
                var tableHeaders = "";
                $.each(myData.columns, function (i, val) {
                    tableHeaders += "<th>" + val + "</th>";
                });

                $("#tableDiv").empty();
                $("#tableDiv").append('<table id="displayTable" class="table table-sm table-bordered table-hover responsive nowrap" cellspacing="0" width="100%"><thead><tr>' + tableHeaders + '</tr></thead></table>');
                // $("#tableDiv").find("table thead tr").append(tableHeaders); 

                $("#displayTable").dataTable({
                    //dom: 'flrtip',
                    //dom: 'rt',
                    scrollY: '300px',
                    dom: 'Bfrtip',
                    buttons: ['csv', 'excel'],
                    data: myData.dt,
                    paging: false,
                    searching: false,
                    order: []
                });

                $('.txta1').addClass('custom-css-class');
                $('.txta2').addClass('textarea-custom-css-class');
                $('.txta3').addClass('textarea-custom-css-class');
                $('.txta4').addClass('textarea-custom-css-class');
                $('.txta5').addClass('textarea-custom-css-class');
                $('.txta6').addClass('textarea-custom-css-class');
                $('.txta7').addClass('textarea-custom-css-class');


            },
            error: function (request, status, error) {
                alert(request.responseText);
            },
        });
    });

    //$('#navBar').hide();

    var isHidden = 0;

    setTimeout(function () {
        $('#btnList').on('click', function () {
            if (isHidden == 1) {
                $('#navBar').show();
                $('#mainContent').removeClass('col-12');
                $('#mainContent').addClass('col-10');
                isHidden = 0;
            } else {
                $('#navBar').hide();
                $('#mainContent').removeClass('col-10');
                $('#mainContent').addClass('col-12');
                isHidden = 1;
            }
        });
    }, 3000);
});

function EditAccess() {

    var ad = '';

    if (typeof localStorage !== 'undefined' && localStorage.getItem('pms_username') !== null) {
        ad = CLDecrypt(localStorage.getItem('pms_username'));
    }

    $.ajax({
        type: "POST",
        async: false,
        url: "/Service/Portal.asmx/CheckAccount",
        data: JSON.stringify({ adAccount: ad }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err == '0') {

                localStorage.setItem("pms_editablePMR", CLEncrypt(myData.data[0]["EditFlag"]));
            }
            else {

                localStorage.setItem("pms_editablePMR", null);

            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}


function InitSiteMaster() {
    /*
        ----------------------------------------------
        MODIFICATION OF AUTOCOMPLETE
        Use this to prevent autocomplete function
        of the browser
        5/29/2018
        -chikoypogi
        ----------------------------------------------
    */

    $("input:text").attr("autocomplete", "off");
    $("textarea").attr("autocomplete", "off");


    /*  ---------------------------------------------- */

    $('ul.dropdown-menu [data-toggle=dropdown]').on('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        $(this).parent().siblings().removeClass('open');
        $(this).parent().toggleClass('open');
    });

    if(localStorage.getItem('pms_isNonAD') !== null){
        $('#btnChangePassword').show();
    }
    else{
        $('#btnChangePassword').hide();
    }

    if (localStorage.getItem("pms_firstName") !== null) {
        $firstName = CLDecrypt(localStorage.getItem("pms_firstName"));
        $firstName = $firstName.toLowerCase();
        $('#cbxMenu').text('Welcome, ' + toTitleCase($firstName));
    }

    $('#btnSaveNewPassword').on('click', function(){
        $oldPassword = $('#txtOldPassword').val();
        $newPassword = $('#txtNewPassword').val();

        if($newPassword.length < 7){
            swal({
                type:'error',
                text:'Password must be atleast 7 characters'
            })
        }
        else{
            ChangePasswordNoAD(CLDecrypt(localStorage.getItem('pms_SID')), $oldPassword, $newPassword);
        }
    });

    $('#btnLogout').on('click', function () {
        swal({
            text: 'Are you sure you want to log-out?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            AddTrail('Logged out', localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
            SaveLogout(localStorage.getItem('pms_empId'));
            window.location.href = "/../index.aspx";
            localStorage.clear();
        })
    });

    $('#btnChangePassword').on('click', function(){
        $('#mdlChangePassword').modal('show');
    });

    if(localStorage.getItem("pms_empId") !== null){
        var currentPage = window.location.pathname.toUpperCase();
        if(currentPage != "/FORMS/ACCESSDENIED.ASPX"){
            if(CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'ADMIN'){
                $('#SystemMaintenanceMenu').hide();
                $('#cbxAdmin').hide();
                $('#PMSMenu').hide();
            }
            else if(CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'HR' || CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'HR2'){
                $('#SystemMaintenanceMenu').show();
                $('#cbxAdmin').hide();
            }
            else{
                $('#SystemMaintenanceMenu').hide();
                $('#cbxAdmin').hide();
                $('#PMSMenu').hide();
            }


            if(localStorage.getItem('pms_appYear') !== null){
                if(currentPage != '/FORMS/PMRCONTROL.ASPX'){
                    if(CLDecrypt(localStorage.getItem('pms_appYear')).toUpperCase() == 'CY'){
                        $('#navNewYear').hide();
                        $('#navMidYear').hide();
                        $('#navClosingYear').show();
                        $('#divider1').hide();
                    }
                    else if(CLDecrypt(localStorage.getItem('pms_appYear')).toUpperCase() == 'MY'){
                        $('#navNewYear').hide();
                        $('#navMidYear').show();
                        $('#navClosingYear').hide();
                        $('#divider3').hide();
                    }
                    else{
                        $('#navNewYear').show();
                        $('#navMidYear').hide();
                        $('#navClosingYear').hide();
                    }
                }
                else{
                    if((CLDecrypt(localStorage.getItem('pms_userType')) == 'HR' || CLDecrypt(localStorage.getItem('pms_userType')) == 'HR2') && localStorage.getItem("pms_appYear") === null){
                        $('#SystemMaintenanceMenu').hide();
                        $('#PMSMenu').hide()
                    }
                }
            }
        }
    }
      InitPms();
}

function toTitleCase(str) {
    return str.replace(/(?:^|\s)\w/g, function (match) {
        return match.toUpperCase();
    });
}

function ChangePasswordNoAD(sid,oldPassword, newPassword){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/ChangePasswordNoAD",
        data: JSON.stringify({ sid: sid, oldPassword: CLEncrypt(oldPassword), newPassword: CLEncrypt(newPassword) }),
        async: false,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if(myData == '1'){
                swal({
                    type:'success',
                    text:'Password have been successfully updated'
                });
                $('#mdlChangePassword').modal('hide');
            }
            else if(myData == '2'){
                swal({
                    type:'error',
                    text:'Old Password does not match'
                });
            }
            else{
                swal({
                    type:'error',
                    text:'An error occured when updating password, please try again.'
                });
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function InitPms(){
    $.ajax({    
        type: "POST",
        async: false,
        url: "/Service/Portal.asmx/CheckPMSStatus",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err == '0') {
                localStorage.setItem("pms_evalYear", CLEncrypt(myData.data[0]["EvalYear"]));
                localStorage.setItem("pms_appYear", CLEncrypt(myData.data[0]["AppYear"]));
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

function SaveLogout(empId){
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveLogoutTime",
        async: false,
        data: JSON.stringify({ empId: CLDecrypt(empId) }),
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