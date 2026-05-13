window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const header = document.getElementById("header");
    if (!header) return;

    if (scrollY > window.innerHeight - 150) {
        header.classList.add("transparent");
    } else {
        header.classList.remove("transparent");
    }
});

function switchToInterview() {
    // changing displayed element
    document.getElementById('interviewTools').style.display = 'grid';
    document.getElementById('learningTools').style.display = 'none';
    document.getElementById('practiceTools').style.display = 'none';
    document.getElementById('otherTools').style.display = 'none';

    document.getElementById('interview').style.background = '#3b8e85';
    document.getElementById('interview').style.color = 'white';

    document.getElementById('learning').style.background = '#dcdcdc';
    document.getElementById('practice').style.background = '#dcdcdc';
    document.getElementById('other').style.background = '#dcdcdc';
    document.getElementById('learning').style.color = 'black';
    document.getElementById('practice').style.color = 'black';
    document.getElementById('other').style.color = 'black';

}

function switchToLearning() {
    // changing displayed element
    document.getElementById('interviewTools').style.display = 'none';
    document.getElementById('learningTools').style.display = 'grid';
    document.getElementById('practiceTools').style.display = 'none';
    document.getElementById('otherTools').style.display = 'none';

    document.getElementById('learning').style.background = '#3b8e85';
    document.getElementById('learning').style.color = 'white';

    document.getElementById('interview').style.background = '#dcdcdc';
    document.getElementById('practice').style.background = '#dcdcdc';
    document.getElementById('other').style.background = '#dcdcdc';
    document.getElementById('interview').style.color = 'black';
    document.getElementById('practice').style.color = 'black';
    document.getElementById('other').style.color = 'black';
}

function switchToPractice() {
    // changing displayed element
    document.getElementById('interviewTools').style.display = 'none';
    document.getElementById('learningTools').style.display = 'none';
    document.getElementById('practiceTools').style.display = 'grid';
    document.getElementById('otherTools').style.display = 'none';

    document.getElementById('practice').style.background = '#3b8e85';
    document.getElementById('practice').style.color = 'white';

    document.getElementById('learning').style.background = '#dcdcdc';
    document.getElementById('interview').style.background = '#dcdcdc';
    document.getElementById('other').style.background = '#dcdcdc';
    document.getElementById('learning').style.color = 'black';
    document.getElementById('interview').style.color = 'black';
    document.getElementById('other').style.color = 'black';
}

function switchToOther() {
    // changing displayed element
    document.getElementById('interviewTools').style.display = 'none';
    document.getElementById('learningTools').style.display = 'none';
    document.getElementById('practiceTools').style.display = 'none';
    document.getElementById('otherTools').style.display = 'grid';

    document.getElementById('other').style.background = '#3b8e85';
    document.getElementById('other').style.color = 'white';

    document.getElementById('learning').style.background = '#dcdcdc';
    document.getElementById('practice').style.background = '#dcdcdc';
    document.getElementById('interview').style.background = '#dcdcdc';
    document.getElementById('learning').style.color = 'black';
    document.getElementById('practice').style.color = 'black';
    document.getElementById('interview').style.color = 'black';
}
