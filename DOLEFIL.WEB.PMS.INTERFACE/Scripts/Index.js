
$(document).ready(function () {
    if (localStorage.getItem('pms_empId') !== null) {
        InitPmsHasStorage();
    }
    else {
        $(document).ajaxStart(function () {
            $("#loadingDiv").show();
        });

        $(document).ajaxStop(function () {
            $("#loadingDiv").hide();
        });

        $('#loadingDiv').hide();
        
        initIndex();
    }
});

/*
-----------------------------------------------------------------------------------
| This function initializes the index page, also checks if the user               |
| has active sessions redirects if there is.                                      |
| Uses local storage                                                              |
| reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage |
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
    $('#btnLoginInformation').click(function () {
        $('#mdlLoginInformation').modal('show');
    });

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
            var currentTime = new Date();
            var h = currentTime.getHours();
            var m = currentTime.getMinutes();
            var s = currentTime.getSeconds();

            localStorage.clear();
            localStorage.setItem("hrs", h);
            localStorage.setItem("min", m);
            localStorage.setItem("sec", s);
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

    $('#btnSaveNewPassword').on('click', function () {
        $oldPassword = $('#txtOldPassword').val();
        $newPassword = $('#txtNewPassword').val();

        if ($newPassword.length < 7) {
            swal({
                type: 'error',
                text: 'Password must be atleast 7 characters'
            })
        }
        else {
            ChangePasswordNoAD(CLDecrypt(localStorage.getItem('pms_SID')), $oldPassword, $newPassword);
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
            var success;
            success =  myData["success"];

            //success = true;
            if (success == true) {
                InitPms();
                localStorage.setItem("pms_username", CLEncrypt(username));
                InitSession(username);
            }
            else {
                CheckCredentialsNoAD(username, password);
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
            swal({
                type: 'error',
                text: 'Please login again. Thank you'
            });
        }
    });
}

/*
-------------------------------------------------------------------------
| This function checks login credentials of non-ad users                |
| Uses ajax and local storage                                           |
| Reference: http://api.jquery.com/jquery.ajax/                         |
| https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
| This function is deprecated non-ad users use an excel alternative     |
-------------------------------------------------------------------------
*/
function CheckCredentialsNoAD(username, password) {
    $.ajax({
        type: "POST",
        url: "/Service/Portal.asmx/CheckCredentialsNoAD",
        data: JSON.stringify({ username: username, password: CLEncrypt(password) }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData == "1") {
                var adAccount = GetAd(username);

                if (adAccount === null || adAccount === undefined) {
                    swal({
                        type: 'error',
                        text: 'No record is found for your account for the current year. Please contact support for registration'
                    });
                }
                else {
                    var isDefault = isDefaultPassword(username);
                    if (isDefault == 1) {
                        swal({
                            type: 'warning',
                            text: 'You are currently using the default password, please change your password.'
                        }).then(function () {
                            InitPms();
                            $('#mdlChangePassword').modal('show');
                            $('#txtOldPassword').val(password);
                            localStorage.setItem("pms_username", CLEncrypt(adAccount));
                            localStorage.setItem("pms_isNonAD", 1);
                            InitSID(adAccount);
                        });
                    }
                    else {
                        InitPms();
                        localStorage.setItem("pms_username", CLEncrypt(adAccount));
                        localStorage.setItem("pms_isNonAD", 1);
                        InitSession(adAccount);
                    }
                }
            }
            else if (myData == "3") {
                swal({
                    type: 'error',
                    text: 'Credentials are incorrrect, please try again.'
                })
                $('#txtUsername').val('');
                $('#txtPassword').val('');
            }
            else if (myData == "2") {
                swal({
                    type: 'error',
                    text: 'Account doesnt exist, please contact support for registration.'
                })
                $('#txtUsername').val('');
                $('#txtPassword').val('');
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured when loggin in, please try again'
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

            console.log(myData.data[0]);
            console.log(myData.data[0]["EmpID"]);
            console.log(myData.data[0]["FirstName"]);
            console.log(myData.data[0]["LastName"]);
            console.log(myData.data[0]["JobLevel"]);
            console.log(myData.data[0]["LastName"]);
            console.log(myData.data[0]["SID"]);

            if (myData.err == '0') {
                //Setting of localStorage
                localStorage.setItem("pms_empId", CLEncrypt(myData.data[0]["EmpID"]));
                localStorage.setItem("pms_firstName", CLEncrypt(myData.data[0]["FirstName"]));
                localStorage.setItem("pms_lastName", CLEncrypt(myData.data[0]["LastName"]));
                localStorage.setItem("pms_jobLevel", CLEncrypt(myData.data[0]["JobLevel"]));
                localStorage.setItem("pms_fullName", CLEncrypt(myData.data[0]["LastName"] + ", " + CLEncrypt(myData.data[0]["FirstName"])));
                localStorage.setItem("pms_editablePMR", CLEncrypt(myData.data[0]["EditFlag"]));
                localStorage.setItem("pms_SID", CLEncrypt(myData.data[0]["SID"]));

                if (myData.data[0]["UserType"] !== null) {
                    localStorage.setItem("pms_userType", CLEncrypt(myData.data[0]["UserType"]));
                }
                else {
                    localStorage.setItem("pms_userType", CLEncrypt("Inactive"));
                }

                if ((myData.data[0]["UserType"].toUpperCase() == 'HR' || myData.data[0]["UserType"].toUpperCase() == 'ADMIN') && localStorage.getItem("pms_appYear") === null) {
                    window.location.href = "Forms/pmrcontrol.aspx";
                }
                else {
                    AddTrail('Logged in', localStorage.getItem('pms_empId'), localStorage.getItem('pms_username'));
                    SaveLogin(localStorage.getItem('pms_empId'));
                    redirectPage();
                }
            }
            else {
                swal({
                    type: 'error',
                    text: 'No record is found for your account for the current year. Please contact support for registration'
                });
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
        async: false,
        url: "/Service/Portal.asmx/CheckPMSStatus",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err == '0') {
                localStorage.setItem("pms_evalYear", CLEncrypt(myData.data[0]["EvalYear"]));
                localStorage.setItem("pms_appYear", CLEncrypt(myData.data[0]["AppYear"]));
                localStorage.setItem("pms_isPMRClosed", CLEncrypt('0'));
            }
            else{
                CheckIsPMRRecentlyClosed();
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
| if pmr is closed                                                      |
| review period                                                         |
| Uses ajax and local storage                                           |
| Reference: http://api.jquery.com/jquery.ajax/                         |
| https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
-------------------------------------------------------------------------
*/
function CheckIsPMRRecentlyClosed(){
    $.ajax({
        type: "POST",
        async: false,
        url: "/Service/Portal.asmx/CheckIsPMRRecentlyClosed",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);

            if (myData.err == '0') {
                localStorage.setItem("pms_evalYear", CLEncrypt(myData.data[0]["EvalYear"]));
                localStorage.setItem("pms_appYear", CLEncrypt(myData.data[0]["AppYear"]));
                localStorage.setItem("pms_isPMRClosed", CLEncrypt('1'));
            }
        },
        error: function (request, status, error){
            alert(request.responseText);
        }
    });
}

/*
-------------------------------------------------------------------------
| This function determines if the user have a saved session if there is |
| it automatically redirects the user to the pmr page depending which   |
| review period                                                         |
| Uses ajax and local storage                                           |
| Reference: http://api.jquery.com/jquery.ajax/                         |
| https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
-------------------------------------------------------------------------
*/
function InitPmsHasStorage() {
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
                localStorage.setItem("pms_isPMRClosed", CLEncrypt('0'));
                redirectPage();
            }
            else{
                CheckIsPMRRecentlyClosed();
                redirectPage();
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
-------------------------------------------------------------------------
| This function generated ad for non-ad users                           |
| Uses ajax and local storage                                           |
| Reference: http://api.jquery.com/jquery.ajax/                         |
| https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
| This function is deprecated non-ad users use an excel alternative     |
-------------------------------------------------------------------------
*/
function GetAd(username) {
    var adAccount;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetAd",
        data: JSON.stringify({ empId: username }),
        async: false,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err != '1') {
                adAccount = myData.data[0]['ADAccount'];
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
    return adAccount;
}

/*
------------------------------------------------------------------------------
| This function redirects user to a certain page after validating credentials|
------------------------------------------------------------------------------
*/
function redirectPage() {

    //window.location.href = "/Forms/main.aspx";
    if (localStorage.getItem("pms_appYear") !== null) {
            $appYear = CLDecrypt(localStorage.getItem("pms_appYear"));
            if ($appYear == 'CY') {
                window.location.href = "/Forms/closingyear.aspx";
            }
            else if ($appYear == 'MY') {
                window.location.href = "/Forms/MidYear.aspx";
            }
            else {
                window.location.href = "/Forms/newyear.aspx";
            }
        }
    else {
        window.location.href = "Forms/accessdenied.aspx";
    }
}

/*
-------------------------------------------------------------------------
| This function gets SID and stores it on local storage                 |
| Uses ajax and local storage                                           |
| Reference: http://api.jquery.com/jquery.ajax/                         |
| https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage  |
| This function is deprecated non-ad users use an excel alternative     |
-------------------------------------------------------------------------
*/
function InitSID(username) {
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
                //Setting of localStorage
                localStorage.setItem("pms_SID", CLEncrypt(myData.data[0]["SID"]));
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured in initializing SID of the employee'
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
----------------------------------------------------------------------
| This function changes password for non-ad users                    |
| Uses ajax                                                          |
| Reference: http://api.jquery.com/jquery.ajax/                      |
| This function is deprecated non-ad users use an excel alternative  |
----------------------------------------------------------------------
*/
function ChangePasswordNoAD(sid, oldPassword, newPassword, adAccount) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/ChangePasswordNoAD",
        data: JSON.stringify({ sid: sid, oldPassword: CLEncrypt(oldPassword), newPassword: CLEncrypt(newPassword) }),
        async: false,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData == '1') {
                swal({
                    type: 'success',
                    text: 'Password have been successfully updated'
                }).then(function () {
                    $('#mdlChangePassword').modal('hide');
                    InitSession(CLDecrypt(localStorage.getItem('pms_username')));
                });
            }
            else if (myData == '2') {
                swal({
                    type: 'error',
                    text: 'Old Password does not match'
                });
            }
            else {
                swal({
                    type: 'error',
                    text: 'An error occured when updating password, please try again.'
                });
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });
}

/*
----------------------------------------------------------------------
| This function checks if it is a default password for non-ad user   |
| Uses ajax                                                          |
| Reference: http://api.jquery.com/jquery.ajax/                      |
| This function is deprecated non-ad users use an excel alternative  |
----------------------------------------------------------------------
*/
function isDefaultPassword(empId){

    var isDefault;

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/CheckIsDefaultPassword",
        data: JSON.stringify({ empId: empId }),
        async: false,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == '0') {
                isDefault = myData.data[0]["isDefault"];
            }
        },
        error: function (request, status, error) {
            alert(request.responseText);
        }
    });

    return isDefault;
}

/*
----------------------------------------------------------
| This function logs a certain action to activity logs   |
| Uses ajax                                              |
| Reference: http://api.jquery.com/jquery.ajax/          |
----------------------------------------------------------
*/
function AddTrail(action, empId, loginName) {
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/AddTrail",
        async: false,
        data: JSON.stringify({ action: action, empId: CLDecrypt(empId), loginName: CLDecrypt(loginName)}),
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

/*
-------------------------------------------------------------
| This functions saves login time                           |
| Uses ajax                                                 |
| Reference: http://api.jquery.com/jquery.ajax/             |
-------------------------------------------------------------
*/
function SaveLogin(empId){

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SaveLoginTime",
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