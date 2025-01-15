<%@ Register Assembly="System.Web.DataVisualization, Version=4.0.0.0, Culture=neutral, PublicKeyToken=31bf3856ad364e35" Namespace="System.Web.UI.DataVisualization.Charting" TagPrefix="asp" %>
<!DOCTYPE html>
<html lang="en">
<head runat="server">
    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=Edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PMR - Login</title>
</head>
<body>

    <!-- My Plugins -->

    <script src="Plugins/jQuery%203.2.1/jquery-3.2.1.js"></script>
    <script src="/Plugins/Popper%20v1/popper.js"></script>
    <script src="/Plugins/Bootstrap%204.0.0/js/bootstrap.js"></script>

    <link href="/Plugins/SweetAlert/sweetalert2.css" rel="stylesheet" />
    <link href="/Plugins/Bootstrap%204.0.0/css/bootstrap.css" rel="stylesheet" />
    <link href="/Plugins/font-awesome-4.7.0/css/font-awesome.css" rel="stylesheet" />

    <style>
        body {
            font: 90%/1.45em "Helvetica Neue", HelveticaNeue, Verdana, Arial, Helvetica, sans-serif;
            margin: 0;
            padding: 0;
            color: #333;
            background-image: url("/Images/sky_background-wallpaper-1920x1440.jpg");
        }

        #btnLoginInformation:hover {
            cursor: pointer;
        }

        body, html {
            height: 100%;
        }

        .card-container.card {
            max-width: 400px;
            padding: 40px 40px;
            opacity: .9;
            max-height: 350px;
        }

        .btn {
            font-weight: 700;
            height: 36px;
            -moz-user-select: none;
            -webkit-user-select: none;
            user-select: none;
            cursor: default;
        }

        /*
        * Card component
        */
        .card {
            background-color: #F7F7F7;
            /* just in case there no content*/
            padding: 20px 25px 30px;
            margin: 0 auto 25px;
            margin-top: 100px;
            /* shadows and rounded borders */
            -moz-border-radius: 2px;
            -webkit-border-radius: 2px;
            border-radius: 20px;
            -moz-box-shadow: 0px 2px 2px rgba(0, 0, 0, 0.3);
            -webkit-box-shadow: 0px 2px 2px rgba(0, 0, 0, 0.3);
            box-shadow: 0px 2px 2px rgba(0, 0, 0, 0.3);
        }

        .profile-img-card {
            width: 96px;
            height: 56px;
            margin: 0 auto 10px;
            display: block;
            font-size: 90px;
        }

        /*
        * Form styles
        */
        .profile-name-card {
            font-size: 16px;
            font-weight: bold;
            text-align: center;
            margin: 10px 0 0;
            min-height: 1em;
        }

        .reauth-email {
            display: block;
            color: #404040;
            line-height: 2;
            margin-bottom: 10px;
            font-size: 14px;
            text-align: center;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            -moz-box-sizing: border-box;
            -webkit-box-sizing: border-box;
            box-sizing: border-box;
        }

        .form-signin #inputEmail,
        .form-signin #inputPassword {
            direction: ltr;
            height: 44px;
            font-size: 16px;
        }

        .form-signin input[type=email],
        .form-signin input[type=password],
        .form-signin input[type=text],
        .form-signin button {
            width: 100%;
            display: block;
            margin-bottom: 10px;
            z-index: 1;
            position: relative;
            -moz-box-sizing: border-box;
            -webkit-box-sizing: border-box;
            box-sizing: border-box;
        }

        .form-signin .form-control:focus {
            border-color: rgb(104, 145, 162);
            outline: 0;
            -webkit-box-shadow: inset 0 1px 1px rgba(0,0,0,.075),0 0 8px rgb(104, 145, 162);
            box-shadow: inset 0 1px 1px rgba(0,0,0,.075),0 0 8px rgb(104, 145, 162);
        }

        .btn.btn-signin {
            background-color: rgb(104, 145, 162);
            padding: 0px;
            font-weight: 700;
            font-size: 14px;
            height: 36px;
            -moz-border-radius: 3px;
            -webkit-border-radius: 3px;
            border-radius: 3px;
            border: none;
            -o-transition: all 0.218s;
            -moz-transition: all 0.218s;
            -webkit-transition: all 0.218s;
            transition: all 0.218s;
        }

            .btn.btn-signin:hover,
            .btn.btn-signin:active,
            .btn.btn-signin:focus {
                background-color: rgb(12, 97, 33);
            }
    </style>

    <div class="container-fluid" id="loginForm">
        <div class="card card-container">
            <img id="profile-img" class="profile-img-card" src="/Images/DoleLogo.png" />
            <p class="h5 text-center">
                Performance<br />
                Management Review
            </p>

            <form class="form-signin">
                <span id="reauth-email" class="reauth-email"></span>

                <input type="text" id="txtUsername" class="form-control" placeholder="Username" style="font-size: 12px;" />
                <input type="password" id="txtPassword" class="form-control" placeholder="Password" style="font-size: 12px;" />
                <input type="button" id="btnLogIn" class="btn btn-lg btn-primary btn-block btn-signin" value="Sign in" style="font-size: 12px;" />
            </form>
        </div>
    </div>

    <!-- CHANGE PASSWORD -->
    <div class="modal fade bd-example-modal-sm" id="mdlChangePassword" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-sm" role="document">

            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    Change Password
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-2"></div>
                        <div class="col-8">
                            <input type="hidden" id="txtOldPassword" class="form-control form-control-sm" style="font-size: 11px;" value="changeme" />
                            <label style="font-size: 11px;">New password:</label>
                            <input type="password" id="txtNewPassword" class="form-control form-control-sm" style="font-size: 11px;" />
                            <br />
                            <input type="button" class="btn btn-primary btn-sm" id="btnSaveNewPassword" value="Change Password" style="font-size: 11px;" />
                        </div>
                        <div class="col-2"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- CHANGE PASSWORD -->

    <!-- LOADING MODAL -->
    <style>
        #loadingDiv {
            position: fixed;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            top: 0;
            z-index: 100;
            background-color: lightgray;
            background: rgba(255,255,255,0.5);
        }

        .plus {
            display: flex;
            margin: 0 auto;
            z-index: 100;
            opacity: 1;
        }
    </style>

    <div id="loadingDiv">
        <img src="/Images/Double%20Ring.gif" class="plus" />
    </div>
    <!-- Loading modal -->

    <!-- My Scripts -->
    <script src="/Scripts/Index.js"></script>
    <script src="/Plugins/SweetAlert/core.js"></script>
    <script src="/Plugins/SweetAlert/sweetalert2.js"></script>
    <script src="/Scripts/CLSecurity.min.js"></script>

    <!-- My Scripts -->
</body>
</html>