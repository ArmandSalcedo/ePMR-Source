<%@ Page Title="Access Denied" Language="vb" AutoEventWireup="false" MasterPageFile="~/SiteMaster1.Master" CodeBehind="AccessDenied.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.AccessDenied" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <div style="height: 402px">
        <table style="margin-left: 50px; margin-top: 50px; height: 284px; width: 751px;">
            <tr>
                <td rowspan="3" style="width: 30%">
                    <img src="../Images/accessDenied.png" style="width: 201px" /></td>
                <td style="width: 70%; vertical-align: bottom">
                    <asp:Label ID="Label1" runat="server" Text="Access Denied. " Font-Bold="True"
                        Font-Size="30px"></asp:Label>
                </td>
            </tr>
            <tr>
                <td style="vertical-align: top">
                    <label id="Label2" style="font-size: 15px;">You may not have access to this page or you haven't logged in yet.  Please login and access the page/link again or contact your system administrator.</label>
                <td>
            </tr>
            <tr style="vertical-align: bottom;">
                <td>
                    <input type="button" id="btnLogIn" value="Log-in" class="btn btn-default btn-lg" />
                </td>
            </tr>
        </table>
    </div>

    <script src="/../Scripts/AccessDenied.min.js"></script>
</asp:Content>