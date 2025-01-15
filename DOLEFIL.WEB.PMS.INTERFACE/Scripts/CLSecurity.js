/*
    CL Nov-22-17
*/

/*
-----------------------------------------------------------
| This function is used to hash (SHA) the parameter given |
| Uses ajax                                               |
| Reference: http://api.jquery.com/jquery.ajax/           |
-----------------------------------------------------------
*/
function SHAHASH(arg) {
    var hash;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/SHAHash",
        data: JSON.stringify({ arg: arg }),
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            hash = data.d;
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\n status: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
    return hash;
}

/*
-----------------------------------------------------------
| This function is used to hash (MD5) the parameter given |
| Uses ajax                                               |
| Reference: http://api.jquery.com/jquery.ajax/           |
-----------------------------------------------------------
*/
function MD5HASH(arg){
    var hash;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/MD5Hash",
        data: JSON.stringify({ arg:arg }),
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            hash = data.d;
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\n status: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
    return hash;
}

/*
-------------------------------------------------------
| This function use to encrypt the parameter given    |
| Uses ajax                                           |
| Reference: http://api.jquery.com/jquery.ajax/       |
-------------------------------------------------------
*/
function CLEncrypt(arg) {
    var encrypted;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/Encrypt",
        data: JSON.stringify({ arg: arg }),
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            encrypted = data.d;
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\n status: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
    return encrypted;
}

/*
-----------------------------------------------------------------
| This function is used to decrypt the encrypted parameter given|
| Uses ajax                                                     |
| Reference: http://api.jquery.com/jquery.ajax/                 |
-----------------------------------------------------------------
*/
function CLDecrypt(arg) {
    var decrypted;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/Decrypt",
        data: JSON.stringify({ arg: arg }),
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            decrypted = data.d;
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\n status: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });
    return decrypted;
}

/*
-----------------------------------------------------------------
| This function is used to check user's access to modules       |
| Uses ajax                                                     |
| Reference: http://api.jquery.com/jquery.ajax/                 |
-----------------------------------------------------------------
*/
function CheckAccess(sid) {
    var isGranted;
    var url = window.location.pathname;  
    var moduleName = url.substring(url.lastIndexOf('/') + 1);   

    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/CheckAccessModules",
        data: JSON.stringify({moduleName: moduleName, sid: sid}),
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            isGranted = myData;
                
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\n status: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });

    return isGranted;
}

/*
-----------------------------------------------------------------
| This function is used to get the HR email address             |
| Uses ajax                                                     |
| Reference: http://api.jquery.com/jquery.ajax/                 |
-----------------------------------------------------------------
*/
function GetHRAddress() {
    var HREmailArray = new Array();
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetHRAddress",
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                for (var i = 0; i < myData.data.length; i++) {
                    HREmailArray.push(myData.data[i]['value']);
                }
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\n status: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });

    return HREmailArray;
}

/*
-----------------------------------------------------------------
| This function is used to get the pmr monitoring email address |
| Uses ajax                                                     |
| Reference: http://api.jquery.com/jquery.ajax/                 |
-----------------------------------------------------------------
*/
function GetPMRMonitoringAddress() {
    var PMRMonitoringEmail;
    $.ajax({
        type: "POST",
        url: "/../Service/Portal.asmx/GetPMRMonitoringAddress",
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var myData = JSON.parse(data.d);
            if (myData.err == "0") {
                PMRMonitoringEmail = myData.data[0]['value'];
            }
        },
        error: function (xhr, err) {
            alert("readyState: " + xhr.readyState + "\n status: " + xhr.status);
            alert("responseText: " + xhr.responseText);
        }
    });

    return PMRMonitoringEmail;
}