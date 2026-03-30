<%@ Page Title="Mid-Year Review" Language="vb" AutoEventWireup="false" MasterPageFile="~/SiteMaster1.Master" CodeBehind="MidYear.aspx.vb" Inherits="DOLEFIL.WEB.PMS.INTERFACE.MidYear" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
    <style>
        .hidden {
            display: none;
        }

        body {
            font-family: 'Tahoma';
            color: black;
            background-color: #fff;
        }

        .sec1td {
            font-size: 11px;
            color: black;
        }

        input > textarea {
            font-size: 11px;
        }

        .card {
            border-color: #428bca;
            box-shadow: 0 10px 20px 0 rgba(0, 0, 0, 0.2), 0 10px 20px 0 rgba(0, 0, 0, 0.19);
        }

        .card-header {
            background-color: #428bca;
            box-shadow: 0 10px 15px 0 rgba(0, 0, 0, 0.2), 0 10px 15px 0 rgba(0, 0, 0, 0.19);
            margin-bottom: 10px;
            color: black;
        }

        .nav-link {
            color: black;
        }

            .nav-link:hover {
                color: white;
            }

        thead > tr > th {
            text-align: center;
            font-size: 10px;
        }

        tbody > tr > td {
            font-size: 11px;
        }

            tbody > tr > td > input[type="text"] {
                font-size: 11px;
            }

        input > text:focus {
            color: black;
        }

        .test {
            float: right;
            margin-top: 5cm;
            right: 0px;
            position: fixed !important;
            z-index: 100;
        }

            .test > input {
                font-size: 10px;
                width: 70px;
            }

                .test > input:hover {
                    box-shadow: 0 14px 15px rgba(0,0,0,0.25), 0 5px 5px rgba(0,0,0,0.22);
                    transition: all .3s;
                    transform: translateZ(10px);
                }

            .test > p {
                font-size: 10px;
                text-align: center;
            }

        .addRow {
            text-align: center;
        }

            .addRow:hover {
                cursor: pointer;
            }

        .pmsheader input[type="text"] {
            font-size: 11px;
            max-height: 100%;
            width: 100%;
            border: none;
            background-color: transparent;
            color: black;
            padding: 0;
        }

        .pmsheader label {
            font-size: 11px;
            max-height: 90%;
            margin: 0;
            padding: 0;
        }

        .nav > li > a {
            padding-top: 3px;
            padding-bottom: 3px;
        }

        .card-header {
            max-height: 40px;
        }

        .clickable:hover {
            cursor: pointer;
            width: 90%;
            height: 90%;
        }

        label {
            font-size: 12px;
        }

        .bordered {
            border: solid 2px #333;
            border-radius: 10px;
        }

        .colored {
            background-color: lightslategray;
            border-radius: 10px;
        }

        .colored2 {
            background-color: #428bca;
        }

            .colored2 p {
                color: #fff;
            }

        .colored p {
            color: #fff;
        }

        .selectedmenu {
            background-color: rgb(12, 97, 33);
        }

        table.table-bordered > thead > tr > th {
            border: 1px #333;
        }

        .btn-color:hover {
            background-color: rgb(12, 97, 33);
        }

        textarea {
            font-size: 11px;
            white-space: pre-line;
        }

        p {
            margin: 0;
            padding: 0;
        }

        #txtEmployeeComments {
            background: #f8d7d7;
        }

            #txtEmployeeComments:focus {
                background: white;
            }

        #txtManagerComments {
            background: #f8d7d7;
        }

            #txtManagerComments:focus {
                background: #a7a7a7;
            }

        .no-gutter > [class*='col-'] {
            padding-left: 0 !important;
            padding-right: 0 !important;
        }

        input[type="button"]:disabled:hover {
            cursor: not-allowed;
        }

        #menubutton:hover {
            cursor: pointer;
        }

        #optionsbutton:hover {
            cursor: pointer;
        }

        .rotate {
            -moz-transition: all .3s linear;
            -webkit-transition: all .3s linear;
            transition: all .3s linear;
        }

            .rotate.down {
                -moz-transform: rotate(180deg);
                -webkit-transform: rotate(180deg);
                transform: rotate(180deg);
            }

        ::-ms-clear {
            display: none;
        }
    </style>

    <div class="container-fluid">
        <div class="row" style="margin-top: 2cm;">
            <div  id="navBar" class="col-2">
                <div class="card" style="margin-bottom: 10px;">
                    <div id="menubutton" class="card-header mb-0 pb-0" role="tab">
                        <div class="row mt-0 pt-0" style="color: #fff">
                            <div class="col-3">
                            </div>
                            <div class="col-4">
                                <label class="h6" style="font-weight: bold;">
                                    MENU
                                </label>
                            </div>
                            <div class="col-2"></div>
                            <div class="col-2">
                                <i id="menuicon" class="fa fa-caret-up rotate" aria-hidden="true" style="font-size: 20px;"></i>
                            </div>
                        </div>
                    </div>

                    <div id="collapsiblemenu" aria-expanded="true">
                        <div class="card-body" style="text-align: center;">
                            <input type="button" id="btnEmployeeHeader" value="EMPLOYEE INFORMATION" class="btn btn-color btn-sm btn-primary mt-0" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnSection1" value="SECTION I - GOALS (Corporate, Division, Individual)" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" disabled="disabled" />
                            <input type="button" id="btnSection2" value="SECTION II - VALUES & COMPETENCIES" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" disabled="disabled" />
                            <input type="button" id="btnSection3" value="SECTION III - PERFORMANCE SUMMARY" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" disabled="disabled" />
                            <input type="button" id="btnSection4" value="SECTION IV - INDIVIDUAL DEVELOPMENT PLAN" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 5px; white-space: normal;" />
                            <input type="button" id="btnSection5" value="SECTION V- NEXT PERIOD (YEAR) GOALS" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; white-space: normal;" />
                        </div>
                    </div>
                </div>

                <div class="card" id="options">
                    <div id="optionsbutton" class="card-header mb-0 pb-0" role="tab">
                        <div class="row mt-0 pt-0" style="color: #fff">
                            <div class="col-2"></div>
                            <div class="col-4">
                                <label class="h6" style="font-weight: bold;">OPTIONS</label>
                            </div>
                            <div class="col-3"></div>
                            <div class="col-2">
                                <i id="optionsicon" class="fa fa-caret-up rotate" aria-hidden="true" style="font-size: 20px;"></i>
                            </div>
                        </div>
                    </div>

                    <div id="collapsibleoptions" aria-expanded="true">
                        <div class="card-body" style="text-align: center;">
                            <div id="saveGoals">
                                <input type="button" id="btnSaveGoals" value="SAVE PMR" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 10px; white-space: normal;" />
                            </div>
                            <div id="sendToRatee">
                                <input type="button" id="btnSendToRatee" value="SEND TO RATEE" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 10px; white-space: normal;" />
                            </div>
                            <div id="sendToLine1">
                                <input type="button" id="btnSendToLine1" value="SEND TO LINE MANAGER 1" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 10px; white-space: normal;" />
                            </div>
                            <div id="sendToLine2">
                                <input type="button" id="btnSendToLine2" value="SEND TO LINE MANAGER 2" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; margin-bottom: 10px; white-space: normal;" />
                            </div>
                            <div id="sendToHr">
                                <input type="button" id="btnSendToHr" value="SEND TO HR" class="btn btn-color btn-sm btn-primary" style="width: 95%; font-size: 10px; white-space: normal;" />
                            </div>
                        </div>
                    </div>
                </div>
               <%-- <div>Logged In Time <span id="LoggedInTime">24:00:00</span></div>
                <div>Current Time <span id="CurrentTime">24:00:00</span></div>--%>
            </div>
             <div id="mainContent" class="col-10">

                <div id="pmrHeader" class="pmsheader hidden animated fadeIn" style="margin-top: 1px;">
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored2">
                            <p style="text-align: justify">
                                <b>PMR INFORMATION</b>
                            </p>
                        </div>

                        <div id="statusMessage" class="form-group row hidden" style="margin-bottom: 1px">
                            <div class="col-2"></div>
                            <div class="col">
                                <label id="txtStatusMessage" class="col-6 col-form-label form-control-plaintext"><b>Note: </b>Your PMR has already been sent for review, any changes to the PMR wont take effect.</label>
                            </div>
                        </div>

                        <div class="container" style="margin-top: 5px;">
                            <div class="form-group row" style="margin-bottom: 0px">
                                <label for="txtPmsProgress" class="col-1 ">PMR Progress: </label>
                                <div class="col-5">
                                    <div class="progress" style="margin-top: 2px;">
                                        <div id="txtPmsProgress" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" style="width: 0%"></div>
                                    </div>
                                </div>

                                <label for="txtPmsStatus" class="col-1 col-form-label form-control-plaintext">PMR Status: </label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtPmsStatus">
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 5px; font-size: 11px;">
                        <div class="colored2">
                            <p style="text-align: justify">
                                <b>EMPLOYEE INFORMATION</b>
                            </p>
                        </div>
                        <div class="container-fluid">

                            <div class="row">
                                <label for="txtEvalYear" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">EvaluationYear:</label>
                                <div class="col-4">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtEvalYear" style="text-align: left;">
                                </div>

                                <label for="txtEmpId" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Employee ID:</label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtEmpId">
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtLastName" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Last Name:</label>
                                <div class="col-4">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtLastName">
                                </div>

                                <label for="txtEmail" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Email:</label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtEmail">
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtFirstName" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">First Name:</label>
                                <div class="col-4">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtFirstName">
                                </div>

                                <label for="txtJobLevel" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Job Level:</label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtJobLevel">
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtPositionTitle" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Position Title:</label>
                                <div class="col-4">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtPositionTitle">
                                </div>

                                <label for="txtHireDate" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Hire Date:</label>
                                <div class="col-5">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtHireDate">
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtDepartment" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Department:</label>
                                <div class="col-4">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtDepartment">
                                </div>

                                <label class="col-1  form-control-plaintext" style="font-weight: bold;">Line Manager:</label>

                                <div class="col-3">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtNameLineManager1" />
                                </div>

                                <div class="col-3 ">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtEmailLineManager1" />
                                </div>
                            </div>

                            <div class="row">
                                <label for="txtDivision" class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">Division:</label>
                                <div class="col-4">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtDivision">
                                </div>
                                <label class="col-1 col-form-label form-control-plaintext" style="font-weight: bold;">2nd Level Mgr:</label>

                                <div class="col-3">
                                    <input readonly="readonly" class="form-control form-control-plaintext" type="text" id="txtNameLineManager2">
                                </div>

                                <div class="col-3 ">
                                    <input readonly class="form-control form-control-plaintext" type="text" id="txtEmailLineManager2" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- hidden -->

                    <input type="hidden" id="txtIdLineManager1" />
                    <input type="hidden" id="txtAdLineManager1" />
                    <input type="hidden" id="txtIdLineManager2" />
                    <input type="hidden" id="txtAdLineManager2" />
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored2">
                            <p style="text-align: justify">
                                <b>REVIEW INFORMATION</b>
                            </p>
                        </div>
                        <div class="row">
                            <div class="col-6">
                                <div class="row">
                                    <div class="col-6">
                                        <label style="font-weight: bold;">Review Period From: </label>
                                    </div>
                                    <div class="col-6">
                                        <input readonly="readonly" type="text" id="txtReviewDateFrom" value="No date entered" />
                                    </div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="row">
                                    <div class="col-6">
                                        <label style="font-weight: bold;">Due Date: </label>
                                    </div>
                                    <div class="col-6">
                                        <input readonly="readonly" type="text" id="txtDueDate" value="No date entered" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-6">
                                <div class="row">
                                    <div class="col-6">
                                        <label style="font-weight: bold;">Review Period To: </label>
                                    </div>
                                    <div class="col-6">
                                        <input readonly="readonly" type="text" id="txtReviewPeriodTo" value="No date entered" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored2">
                            <p style="text-align: justify">
                                <b>GENERAL INSTRUCTIONS:</b>
                            </p>
                        </div>

                        The Performance Review Form is used to document employee performance during a specified review period.  The purpose of this evaluation is to communicate clearly to the person being reviewed how well he/she is meeting expectations in his/her current position.  This form is composed of five (5) sections, namely:
        <br />
                        <br />

                        SECTION I. 		Goals (Corporate, Team- Division/Department, Individual)
        <br />
                        SECTION II.		Competencies
        <br />
                        SECTION III. 	Performance Summary
        <br />
                        SECTION IV. 	Individual Development Plan
        <br />
                        SECTION V.      Next Period (Year) Goals
        <br />
                        <br />
                        Each section has its own set of instructions on how it should be accomplished.  Please be objective and as fair as possible as the results of this performance review will influence the career of the Employee.  Kindly make sure that all the contents of this Performance Review Form are shown to and discussed with the Employee.  If you feel you need to review the rationale, key principles, guidelines and procedures for accomplishing this Performance Review Form, please consult your Human Resources Division.
                    </div>

                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="row">
                            <div class="col-4">
                                <label id="txtEmployeeNameSentDate">Employee:</label>
                                <div class="bordered">
                                </div>
                                <label id="txtPMRSentDate">Sent Date: </label>
                            </div>
                            <div class="col-4">
                                <label id="txtApproverNameApproveDate">Immediate Line Manager:</label>
                                <div class="bordered">
                                </div>
                                <label id="txtPMRApp1Date">Approve Date: </label>
                            </div>
                            <div class="col-4">
                                <label id="txtApprover2NameApproveDate">2nd Level/Line Manager:</label>
                                <div class="bordered">
                                </div>
                                <label id="txtPMRApp2Date">Approve Date: </label>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="divGoals" class="hidden animated fadeIn" style="margin-bottom: 2cm;">
                    <div class="bordered " style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">
                        <div class="colored">
                            <p style="text-align: center">
                                <b>SECTION V - NEXT PERIOD (YEAR) GOALS</b>
                            </p>
                        </div>

                        <div id="section1Instruction" style="text-align: justify; font-size: 11px">
                        </div>
                    </div>
                    <div class="bordered" style="margin-bottom: 10px;">
                        <table id="tblSection1" class="table table-sm table-bordered" style="width: 100%; font-size: 12px;">
                            <thead class="table-primary">
                                <tr>
                                    <th>Goal Type</th>
                                    <th>Goal Description</th>
                                    <th>Performance Measures1</th>
                                    <th>Performance Measures2</th>
                                    <th>Performance Measures3</th>
                                    <th>Performance Measures4</th>
                                    <th>Performance Measures5</th>
                                    <th>Completion Date</th>
                                    <th>% Weight</th>
                                    <th>Status</th>
                                    <th>Remarks</th>
                                </tr>
                            </thead>
                            <tbody style="font-size: 8px;">
                            </tbody>
                        </table>
                        <div class="row" style="margin-top: 10px;">
                            <div class="col-10"></div>
                            <div class="col-2">
                                <input type="button" id="btndeletegoal" class="btn btn-sm btn-outline-danger" value="Delete Goal" style="font-size: 11px;" />
                                <input type="button" id="btnaddgoal" class="btn btn-sm btn-outline-primary text-right" value="Add Goal" style="font-size: 11px" />
                            </div>
                        </div>

                        <div class="container form-group row" style="margin-top: 15px;">
                            <div class="col-3" id="divGoalWeight">
                                <div class="form-group row" style="height: 10px; margin-bottom: 30px;display:none;">

                                    <div class="col-12" style="text-align: center;">
                                        <label for="prgCorp" style="font-size: 11px;">Corporate</label>
                                        <div class="progress">
                                            <div id="prgCorp" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                        </div>
                                    </div>
                                </div>
                            <div id="prgBarDivDept" class="form-group row" style="height: 10px; margin-bottom: 30px;">
                                 <div class="col-md-12" style="text-align: center;">
                                     <label for="prgDept" style="font-size: 11px;">DivDept</label>
                                     <div class="progress">
                                         <div id="prgDivDept" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                     </div>
                                 </div>
                             </div>
                            <div id="prgBarDiv" class="form-group row" style="height: 10px; margin-bottom: 30px;">
                                 <div class="col-md-12" style="text-align: center;">
                                     <label for="prgDept" style="font-size: 11px;">Dept</label>
                                     <div class="progress">
                                         <div id="prgDept" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                     </div>
                                 </div>
                             </div>
                              <div id="prgBarDept" class="form-group row" style="height: 10px; margin-bottom: 30px;">
                                  <div class="col-md-12" style="text-align: center;">
                                      <label for="prgDiv" style="font-size: 11px;">Div</label>
                                      <div class="progress">
                                          <div id="prgDiv" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                      </div>
                                  </div>
                              </div>
                                <div class="form-group row" style="height: 10px; margin-bottom: 30px;">

                                    <div class="col-md-12" style="text-align: center;">
                                        <label for="prgInd" style="font-size: 11px;">Individual</label>
                                        <div class="progress" style="margin-bottom: 10px;">
                                            <div id="prgInd" class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-2">
                                <table id="tblSection1Guide" class="table table-sm table-bordered table-striped" style="width: 100%; font-size: 9px;">
                                    <thead>
                                        <tr>
                                            <th>Weight
                                            </th>
                                            <th>Distribution
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody style="text-align: center;">
                                        <tr>
                                        </tr>
                                        <tr style="display:none;">
                                            <td>Corp</td>
                                            <td>
                                                <label class="lead" id="tdCorpGuide" style="font-size: 11px; text-align: center; padding: 0;">0</label>
                                            </td>
                                        </tr>
                                         <tr>
                                             <td style="vertical-align: middle;">Dept</td>
                                             <td>
                                                 <input type="text" id="tdDeptGuide" class="form-control numbers-only" disabled="disabled" style="width: 70%; margin-left: 25px; font-size: 15px; font-weight: bold; text-align: center;" value="0"/>
                                             </td>
                                         </tr>
                                        <tr>
                                            <td style="vertical-align: middle;">Div</td>
                                            <td>
                                                <input type="text" id="tdDivGuide" class="form-control numbers-only" disabled="disabled" style="width: 70%; margin-left: 25px; font-size: 15px; font-weight: bold; text-align: center;" value="0"/>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Ind</td>
                                            <td>
                                                <input type="text" id="tdIndGuide" class="form-control numbers-only" disabled="disabled" style="width: 70%; margin-left: 25px; font-size: 15px; font-weight: bold; text-align: center;" value="0"/>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                                <table id="tblSection1GuideDirector" class="table table-sm table-bordered table-striped" style="width: 100%; font-size: 9px;">
                                    <thead>
                                        <tr>
                                            <th>Weight
                                            </th>
                                            <th>Distribution
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody style="text-align: center;">
                                        <tr>
                                        </tr>
                                        <tr style="display:none;">
                                            <td>Corp</td>
                                            <td>
                                                <label class="lead" id="tdCorpGuideDirector" style="font-size: 11px; text-align: center; padding: 0;">0</label>
                                            </td>
                                        </tr>
                                         <tr>
                                             <td style="vertical-align: middle;">DivDept</td>
                                             <td>
                                                 <input type="text" id="tdDivDeptGuide" class="form-control numbers-only" disabled="disabled" style="width: 70%; margin-left: 25px; font-size: 15px; font-weight: bold; text-align: center;" value="0"/>
                                             </td>
                                         </tr>
                                        <tr>
                                            <td>Ind</td>
                                            <td>
                                                <input type="text" id="tdIndGuideDirector" class="form-control numbers-only" disabled="disabled" style="width: 70%; margin-left: 25px; font-size: 15px; font-weight: bold; text-align: center;" value="0"/>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="col-5"></div>
                            <%--<div class="col-2">
                                <table id="tblSection1TotalScore" class="table table-sm table-bordered table-striped" style="font-size: 11px;">
                                    <tbody class="table-striped" style="text-align: center;">
                                        <tr>
                                            <td>Total Weighted Score:</td>
                                            <td>
                                                <label class="lead" id="tdSec1WeighTotal" style="font-size: 20px; text-align: center;">0</label></td>
                                        </tr>
                                        <tr>
                                            <td>Assigned(%):</td>
                                            <td>
                                                <label class="lead" id="tdAssigned" style="font-size: 20px; text-align: center;">70</label></td>
                                        </tr>
                                        <tr>
                                            <td>Section 1 Score</td>
                                            <td>
                                                <label class="lead" id="tdSection1Score" style="font-size: 20px; text-align: center;">0.00</label></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>--%>
                 <textarea id="json-result" style="display:none;height:500px;width:350px;"></textarea>
                        </div>
                    </div>
                </div>
                <div id="divIdp" class="hidden animated fadeIn" style="margin-bottom: 1.5cm;">
                    <div class="bordered" style="padding: 5px 5px 5px 5px; margin-bottom: 10px; font-size: 11px;">

                        <div class="colored">
                            <p style="text-align: center">
                                <b>SECTION IV - INDIVIDUAL DEVELOPMENT PLAN</b>
                            </p>
                        </div>

                        <div id="section4Instruction" style="text-align: justify; font-size: 11px">
                        </div>
                    </div>

                    <div class="bordered" style="margin-bottom: 15px;">
                        <table id="tblSection4" class="table table-sm table-bordered" style="font-size: 12px; width: 100%;">
                            <thead class="table-primary">
                                <tr>
                                    <th>Performance Expectation</th>
                                    <th>Competency/Functional Responsibility</th>
                                    <th>Developmental Activity</th>
                                    <th>Activity Deadline</th>
                                    <th>Status</th>
                                    <th>Remarks</th>
                                </tr>
                            </thead>
                            <tbody class="table-hover table-striped">
                            </tbody>
                        </table>
                        <div class="row" style="margin-top: 10px; margin-bottom: 10px;">
                            <div class="col-10"></div>
                            <div class="col-2">
                                <input type="button" id="btndeleteidp" class="btn btn-sm btn-outline-danger" value="Delete IDP" style="font-size: 11px;" />
                                <input type="button" id="btnaddidp" class="btn btn-sm btn-outline-primary" value="Add IDP" style="font-size: 11px" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Email modal -->
    <div class="modal fade sm-example-modal-lg" id="emailModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static">
        <div class="modal-dialog modal-lg" role="document">

            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h6 class="modal-title" id="emailModalTitle"></h6>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="container pmsheader">
                        <div class="hidden">
                            <div class="form-group row" style="margin-bottom: 5px">
                                <label for="SendTo" class="col-2 col-form-label form-control-plaintext">Employee: </label>
                                <div class="col-5">
                                    <input type="text" id="empName" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                                <div class="col-5">
                                    <input type="text" id="empEmail" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                            </div>
                            <div id="currentApprover" class="form-group row" style="margin-bottom: 10px">
                                <label for="SendTo" class="col-2 col-form-label form-control-plaintext">Current Approver: </label>
                                <div class="col-5">
                                    <input type="hidden" id="approverId" />
                                    <input type="text" id="approverName" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                                <div class="col-5">
                                    <input type="text" id="approverEmail" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                            </div>

                            <div id="nextApprover" class="form-group row" style="margin-bottom: 10px">
                                <label for="SendTo" class="col-2 col-form-label form-control-plaintext">Next Approver: </label>
                                <div class="col-5">
                                    <input type="hidden" id="nextApproverId" />
                                    <input type="text" id="nextApproverName" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                                <div class="col-5">
                                    <input type="text" id="nextApproverEmail" class="form-control form-control-plaintext sec1td" readonly="readonly">
                                </div>
                            </div>
                        </div>
                        <label for="approverRemarks" class="col-form-label form-control-plaintext sec1td">Remarks: </label>
                        <div class="form-group row" style="margin-bottom: 10px;">
                            <div class="col-11">
                                <textarea id="approverRemarks" class="form-control form-control-sm sec1td" rows="5"></textarea>
                            </div>
                            <div class="col-1"></div>
                        </div>

                        <div class="row">
                            <div class="col-8"></div>
                            <div class="col-4">
                                <div class="form-group">
                                    <br />
                                    <input type="button" id="btnSendEmail" class="btn btn-primary btn-sm" value="Send" />
                                    <input type="button" id="btnCancelEmail" class="btn btn-danger btn-sm" value="Cancel" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Instruction modal -->
    <div class="modal fade sm-example-modal-lg" id="instructionModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLongTitle" aria-hidden="true" data-backdrop="static" style="max-height: 700px;">
        <div class="modal-dialog modal-lg" role="document">
            <div class="modal-content">
                <div class="modal-header" style="background: url('../Images/doleshine.png') no-repeat; background-size: cover;">
                    <h6 class="modal-title">Instructions</h6>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="container-fluid">
                        <p id="txtInstructions" class="lead" style="font-size: 10px;">
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>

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

         .dataTables_scrollHeadInner {
             width: 100% !important;
         }

         div.dataTables_scrollHead table.table-bordered {
              width: 100% !important;
         }

        #btnList {
            cursor: pointer !important;
        }
    </style>
    <div id="loadingDiv">
        <img src="/../Images/Double%20Ring.gif" class="plus" />
    </div>
    <!-- Loading modal -->

    <script src="/../Scripts/MidYear.js?v=<%=ConfigurationManager.AppSettings("VersionNumber")%>"></script>
</asp:Content>