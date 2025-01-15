$(document).ready(function () {
	InitAccessDenied();
});


/*
--------------------------------------------------------------
| Javascript for access denied page for ADMIN.				 |
| Displays access denied page and gives an option to login   |
| once login button is clicked redirects to admin.aspx       |
--------------------------------------------------------------
*/
function InitAccessDenied(){
	$('#SystemMaintenanceMenu').hide();
	$('#PMSMenu').hide();
	$('#AdminMenu').hide();
	$('#UserMenu').hide();

	$('#btnLogIn').on('click', function() {
        window.location.href = "/../admin.aspx";
        localStorage.clear();
    });
}