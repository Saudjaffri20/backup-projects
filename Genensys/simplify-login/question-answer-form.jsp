<!DOCTYPE html>
<html>

<head>
    <title>Referal Form</title>

    <!--Meta tags-->
    <meta name="viewport" content="width=320, user-scalable=no" />
    <meta http-equiv="Content-type" content="text/html, charset=utf-8">
    <meta name="robots" content="noindex, nofollow">

    <link rel="stylesheet" href="Android/css/form-style.css" />
    <link rel="stylesheet" href="Android/css/signature-pad.css" />
    <!--Font Awesome Icon-->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">

    <style>
        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            font-weight: 600;
            margin-bottom: 8px;
        }

        .form-group input,
        .form-group select {
            width: 100%;
            padding: 10px;
            border-radius: 8px;
            border: 1px solid #ccc;
            font-size: 16px;
        }

        .accordion-card {
            background-color: #fff;
            padding: 20px;
            margin-bottom: 16px;
            border-radius: 10px;
            box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
        }

        .accordion-card select {
            width: 100px;
            padding: 10px;
            border-radius: 8px;
            border: 1px solid #ccc;
            font-size: 16px;
        }

        .question-text {
            margin-bottom: 12px;
            line-height: 1.6;
            color: #444;
        }

        button {
            margin-top: 30px;
            padding: 14px 25px;
            background-color: #007bff;
            color: white;
            font-size: 16px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            width: 100%;
        }

        button:hover {
            background-color: #0056b3;
        }
    </style>

    <script src="Android/js/jquery.min.js"></script>
    <script src="Android/js/jquery.mobile-1.0rc2.js"></script>
</head>

<body onload="init()">
    <div id="pageloader">
        <img src="Android/img/loader.gif" alt="processing..." />
    </div>
    <div id="app" class="app">
        <div class="navbar">
            <a id="back" href="#"><i class="fa fa-arrow-left"></i></a>
            <div class="title">Referral Form</div>
        </div>

        <div data-role="content">
            <div class="form-container">
                <form method="post" id="ref_form">
                    <!-- Patient Info -->
                    <div class="form-group">
                        <label for="patientName">Patient Name</label>
                        <input type="text" id="patientName" name="patientName" required>
                    </div>

                    <div class="form-group">
                        <label for="dob">Date of Birth</label>
                        <input type="date" id="dob" name="dob" required>
                    </div>

                    <div class="form-group">
                        <label for="gender">Gender</label>
                        <select id="gender" name="gender" required>
                            <option value="female">Female</option>
                            <option value="male">Male</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <!-- Questions with dropdowns -->
                    <div class="accordion-card">
                        <div class="question-text">
                            Have you been experiencing more stress than usual?<br />
                            ¿Ha estado experimentando más estrés de lo habitual?
                        </div>
                        <select name="stress">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Do you find it difficult to complete tasks at home or work?<br />
                            ¿Le resulta difícil completar tareas en el hogar o el trabajo?
                        </div>
                        <select name="tasks">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Do you experience nervousness or sadness?<br />
                            ¿Experimenta nerviosismo o tristeza?
                        </div>
                        <select name="nervousness">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Have you experienced jobloss?<br />
                            ¿Ha perdido su empleo recientemente?
                        </div>
                        <select name="jobloss">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Are you struggling in your relationships?<br />
                            ¿Está teniendo dificultades en sus relaciones personales?
                        </div>
                        <select name="relationships">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Do you find yourself worrying a lot about your future?<br />
                            ¿Se encuentra preocupándose mucho por su futuro?
                        </div>
                        <select name="worry">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Are you having trouble sleeping?<br />
                            ¿Está teniendo problemas para dormir?
                        </div>
                        <select name="sleeping">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Are you experiencing difficulty obtaining food for you and your family?<br />
                            ¿Está experimentando dificultades para obtener alimentos para usted y su familia?
                        </div>
                        <select name="food">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Do you feel safe at home?<br />
                            ¿Se siente seguro/a en su hogar?
                        </div>
                        <select name="safe_home">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <div class="accordion-card">
                        <div class="question-text">
                            Would you like help sorting through some of these difficulties?<br />
                            ¿Le gustaría recibir ayuda para manejar algunas de estas dificultades?
                        </div>
                        <select name="help">
                            <option value="yes" selected>Yes</option>
                            <option value="no">No</option>
                        </select>
                    </div>

                    <button type="submit">Submit</button>
                </form>
            </div>
        </div><!-- /content -->
    </div><!-- /page -->
    <!-- Include js File Here -->
    <script src="Android/js/signature_pad.umd.js"></script>
    <script src="Android/js/app.js"></script>
    <script>
        $(document).ready(function () {
            //Set the Token in Form Header
            $("#token").val(window.localStorage.getItem("token"));

            //Event for Back button
            $("#back").on("click", function () {
                window.location.href = "FindPatient.html";
            });

            //Set Name and Dob from previous values
            $("#dobyy").on("blur", function () {
                var mm = ("0" + parseInt(document.getElementById("dobmm").value)).slice(-2);
                var dd = ("0" + parseInt(document.getElementById("dobdd").value)).slice(-2);
                var yy = document.getElementById("dobyy").value;
                $("#dob").val(yy + "-" + mm + "-" + dd);
            });
            // signature 
            var wrapper = document.getElementById("signature-pad");
            var canvas = wrapper.querySelector("canvas");
            var signaturePad = new SignaturePad(canvas, {
                // It's Necessary to use an opaque color when saving image as JPEG;
                // this option can be omitted if only saving as PNG or SVG
                backgroundColor: 'rgb(255, 255, 255)'
            });

            $("#ref_form").on("submit", function (e) {

                //add signature data to the form
                var dataURL = signaturePad.toDataURL();
                document.getElementById("signature").value = dataURL;

                //disable the button so we can't resubmit while we wait
                $("#submitButton", this).attr("disabled", "disabled");
                var status = navigator.onLine;
                if (!status) {
                    alert("Please check your connection..");
                    // window.location = "FindPatient.html";
                } else if (signaturePad.isEmpty()) {
                    alert("Signature is Required");
                } else {
                    //Show the Page loader
                    $("#pageloader").fadeIn();
                    //Post form to the FormSubmit API
                    $.post("https://simplifytherapy.genensys.com/amcc/api/PDFSubmit", $("#ref_form").serialize(), function (data) {
                        if (data.message == "Success") {
                            $("#ref_form").trigger("reset");
                            $("#pageloader").fadeOut();
                            alert("Form Submitted Successfuly...\nThank You :)");
                            //Remove the Page Loader on Succesfull
                            $("#pageloader").fadeOut();
                            location.reload(true);
                            //Redirect to FindPatientForm

                        } else {
                            alert("Could not Submit the form, please try again...");
                            $("#pageloader").fadeOut();
                        }
                        /*$("#submitButton").removeAttr("disabled");*/

                    });
                }
                return false;
            });
        });
        function init() {
            var today = new Date();
            document.getElementById("date").value = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
        }
    </script>
</body>

</html>