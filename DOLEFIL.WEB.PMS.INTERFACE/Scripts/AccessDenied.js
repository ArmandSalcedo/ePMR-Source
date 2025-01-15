$(document).ready(function () {
	InitAccessDenied();
});


/*
--------------------------------------------------------------
| Javascript for access denied page.						 |
| Displays access denied page and gives an option to login   |
| once login button is clicked redirects to index.aspx       |
--------------------------------------------------------------
*/
function InitAccessDenied(){
	$('#SystemMaintenanceMenu').hide();
	$('#PMSMenu').hide();
	$('#AdminMenu').hide();
	$('#UserMenu').hide();

	$('#btnLogIn').on('click', function () {
		localStorage.clear();
        window.location.href = "/../index.aspx";
    });

}