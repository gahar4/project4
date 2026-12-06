

    let phq1 = document.getElementsByName("q1");
    let phq2 = document.getElementsByName("q2");
    let phq3 = document.getElementsByName("q3");
    let phq4 = document.getElementsByName("q4");
    let phq5 = document.getElementsByName("q5");
    let phq6 = document.getElementsByName("q6");
    let phq7 = document.getElementsByName("q7");
    let phq8 = document.getElementsByName("q8");
    let phq9 = document.getElementsByName("q9");
    
    let results = [];

    //Updates the results section with score and severity, if triggered by testSubmit//
function displayResults() {
    const testResults = document.getElementById('test-results');
    const score = document.getElementById('score');
    const severity = document.getElementById('severity');

    
    testResults.innerHTML = '';
    results.forEach (result => {
        const resultBox = document.createElement('div');
        resultBox.className = 'result-box';
        resultBox.innerHTML = `
        <h3>Your Score</h3>
        <p>${result.score} out of 27</p>
        <h3>Depression</h3>
        <p>${result.severity}</p>`;
        testResults.appendChild(resultBox);
    }       
    )
}

//Triggered by the submit button//
function testSubmit() {

    let score = 0;
    let severity = "";
    //checking whether a selection has been made for each question, and if so, getting the value and adding it to score// 
    phq1.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        }
    });
    phq2.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        }
    });
    phq3.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        }
    });
    phq4.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        }
    });
    phq5.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        }
    });
    phq6.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        }
    });
    phq7.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        }
    });
    phq8.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        }
    });
    phq9.forEach((e) => {
        if (e.checked) {
            score += parseInt(e.value);
        };
    });
    
    let safeAlert = 0
    phq9.forEach((e) => {
        if (e.checked) {
            safeAlert = parseInt(e.value);
        }
    });

    //alert popup for any answer besides Not at all for the last question about suicide//

    if (safeAlert > 0) {
        alert("If you are having active thoughts of suicide and have/plan to act on them, please go to your nearest emergency department or call 911.\nYou may benefit from seeing a mental health professional. You matter!");
    };

    //calculates severity of depression according to official phq9 scoring//

    if (score >= 20) {
        severity = "Severe";
    } else if (score >= 15) {
        severity = "Moderately Severe";
    } else if (score >= 10) {
        severity = "Moderate";
    } else if (score >= 5) {
        severity = "Mild";
    } else {
        severity = "Minimal<br>or none";
    };

    //adding results to the array//
    const testResult = {
        score,
        severity
    };

    results.push(testResult);

    displayResults();

    return false;
}

//triggered by clear button, resets the test form and results//

function testReset() {
    results = [];
    score = 0;
    severity = "";
    displayResults();
}

