$(document).ready(function () {
    InitAdminMaster();
});


/*
-----------------------------------------------------------------------------------
| Initializes the admin master page, runs required functions                      |
| Uses local storage                                                              |
| reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage |
-----------------------------------------------------------------------------------
*/
function InitAdminMaster() {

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

    if (localStorage.getItem("pms_firstName") !== null) {
        $firstName = CLDecrypt(localStorage.getItem("pms_firstName"));
        $firstName = $firstName.toLowerCase();
        $('#cbxMenu').text('Welcome, ' + toTitleCase($firstName));
    }

    $('#btnLogout').on('click', function () {
        swal({
            text: 'Are you sure you want to log-out?',
            type: 'info',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Confirm'
        }).then(function () {
            window.location.href = "/../admin.aspx";
            localStorage.clear();
        })
    });

    var currentPage = window.location.pathname.toUpperCase();
    if(currentPage != "/FORMS/ACCESSDENIED1.ASPX"){
        if(CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'ADMIN'){
            $('#SystemMaintenanceMenu').show();
            $('#cbxAdmin').show();
        }
        else if(CLDecrypt(localStorage.getItem('pms_userType')).toUpperCase() == 'HR'){
            $('#SystemMaintenanceMenu').show();
            $('#cbxAdmin').hide();
        }
        else{
            $('#SystemMaintenanceMenu').hide();
            $('#cbxAdmin').hide();
        }
    }
}


function toTitleCase(str) {
    return str.replace(/(?:^|\s)\w/g, function (match) {
        return match.toUpperCase();
    });
}