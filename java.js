const expected = document.getElementById("expected");
const actual = document.getElementById("actual");
const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");
const result = document.getElementById("result");

compareBtn.onclick = function() {
    result.innerHTML = "";

    if (expected.value === "" || actual.value === "") {
        result.innerHTML = "<li>Please enter text in both areas</li>";
        return;
    }

    const lines1 = expected.value.split("\n");
    const lines2 = actual.value.split("\n");

    const maxLines = Math.max(lines1.length, lines2.length);
    for (let i = 0; i < maxLines; i++) {
        if (lines1[i] !== lines2[i]) {
            result.innerHTML += `<li>Line ${i + 1} is different</li>`;
        }
    }

    if (result.innerHTML === "") {
        result.innerHTML = "<li>No differences found</li>";
    }
};

clearBtn.onclick = function() {
    expected.value = "";
    actual.value = "";
    result.innerHTML = "";
};