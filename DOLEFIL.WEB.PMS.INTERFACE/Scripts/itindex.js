$(document).ready(function () {
    $(document).ajaxStart(function () {
        $("#loadingDiv").show();
    });

    $(document).ajaxStop(function () {
        $("#loadingDiv").hide();
    });

    $('#loadingDiv').hide();

    initIndex();
});

/*
-----------------------------------------------------------------------------------
| This function initializes the index page for IT Security                        |
-----------------------------------------------------------------------------------
*/
function initIndex() {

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

    /*  ---------------------------------------------- */
    
    InitPms();

    $('#btnLogIn').click(function () {
        $username = $('#txtUsername').val();
        $password = $('#txtPassword').val();

        if ($username == "") {
            swal({
                type: "error",
                text: "Please input username."
            });
            $('#txtUsername').focus();
        }
        else if ($password == "") {
            swal({
                type: "error",
                text: "Please input password."
            });
            $('#txtPassword').focus();
        }
        else {
            CheckCredentials($username, $password)
        }
    });

    $('#txtPassword').keyup(function (e) {
        if (e.keyCode == 13) {
            $('#btnLogIn').click();
        }
    });

    $('#txtUsername').keyup(function (e) {
        if (e.keyCode == 13) {
            $('#btnLogIn').click();
        }
    });
}

/*
-------------------------------------------------------------------------
| This function checks credentials of ad users                          |
| Uses ajax and local storage                                           |
| Reference: http://api.jquery.com/jquery.ajax/                         |
| https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
| This function is deprecated non-ad users use an excel alternative     |
-------------------------------------------------------------------------
*/
function CheckCredentials(username, password) {
    $.ajax({
        type: "POST",
        url: "/Service/Portal.asmx/checkAD",
        data: JSON.stringify({ username: username, password: password }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData["success"] == true) {
                localStorage.setItem("pms_username", CLEncrypt(username));
                InitSession(username);
            }
            else {
                swal({
                    type: 'error',
                    text: 'Credentials are incorrrect, please try again.'
                })
                $('#txtUsername').val('');
                $('#txtPassword').val('');
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
-------------------------------------------------------------------------
| This function gets the user data and stores it on local storage       |
| Uses ajax and local storage                                           |
| Reference: http://api.jquery.com/jquery.ajax/                         |
| https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
-------------------------------------------------------------------------
*/
function InitSession(username) {
    $.ajax({
        type: "POST",
        async: false,
        url: "/Service/Portal.asmx/CheckAccount",
        data: JSON.stringify({ adAccount: username }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err == '0') {
                localStorage.setItem("pms_empId", CLEncrypt(myData.data[0]["EmpID"]));
                localStorage.setItem("pms_firstName", CLEncrypt(myData.data[0]["FirstName"]));
                localStorage.setItem("pms_lastName", CLEncrypt(myData.data[0]["LastName"]));
                localStorage.setItem("pms_jobLevel", CLEncrypt(myData.data[0]["JobLevel"]));
                localStorage.setItem("pms_fullName", CLEncrypt(myData.data[0]["LastName"] + ", " + CLEncrypt(myData.data[0]["FirstName"])));
                localStorage.setItem("pms_editablePMR", CLEncrypt(myData.data[0]["EditFlag"]));
                localStorage.setItem("pms_SID", CLEncrypt(myData.data[0]["SID"]));

                localStorage.setItem("pms_userType", CLEncrypt(myData.data[0]["UserType"]));
                window.location.href = "Forms/itsecurity.aspx";

            }
            else {
                swal({
                    type: 'error',
                    text: 'No record is found for your account. Please contact support for registration'
                })
                localStorage.clear();
                InitPms();
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
-------------------------------------------------------------------------
| This function initializes the evaluation year and app year            |
| if pmr review period is open                                          |
| Uses ajax and local storage                                           |
| Reference: http://api.jquery.com/jquery.ajax/                         |
| https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
-------------------------------------------------------------------------
*/
function InitPms() {
    $.ajax({
        type: "POST",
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