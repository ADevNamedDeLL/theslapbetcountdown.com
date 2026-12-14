const digitPath = "num/c";
const colonPath = "num/colon.gif";
const countdown = document.getElementById("countdownDisp");
const targetImage = document.getElementById("target-image");
const countdownArea = document.getElementById("countdown-area");

function thanksgivingFor(year) {
    const firstNovember = new Date(year, 10, 1);
    const firstThursdayOffset = (4 - firstNovember.getDay() + 7) % 7;
    const thanksgivingDay = 1 + firstThursdayOffset + 21;
    return new Date(year, 10, thanksgivingDay, 0, 0, 0, 0);
}

function getNextThanksgiving(now) {
    const thisYearTarget = thanksgivingFor(now.getFullYear());
    const nextYearTarget = thanksgivingFor(now.getFullYear() + 1);

    if (now >= thisYearTarget && now < new Date(thisYearTarget.getFullYear(), 10, thisYearTarget.getDate() + 1)) {
        return thisYearTarget;
    }

    return now < thisYearTarget ? thisYearTarget : nextYearTarget;
}

function renderDigits(element, value, count) {
    element.replaceChildren();
    const padded = String(value).padStart(count, "0").slice(-count);

    for (const character of padded) {
        const digit = document.createElement("img");
        digit.className = "digit";
        digit.src = `${digitPath}${character}.gif`;
        digit.alt = character;
        element.appendChild(digit);
    }
}

function updateCountdown() {
    const now = new Date();
    const target = getNextThanksgiving(now);
    const targetDayEnd = new Date(target.getFullYear(), 10, target.getDate() + 1);

    if (now >= target && now < targetDayEnd) {
        countdownArea.hidden = true;
        targetImage.hidden = false;
        return;
    }

    countdownArea.hidden = false;
    targetImage.hidden = true;

    const remaining = Math.max(0, target.getTime() - now.getTime());
    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    renderDigits(document.getElementById("days"), days, 3);
    renderDigits(document.getElementById("hours"), hours, 2);
    renderDigits(document.getElementById("minutes"), minutes, 2);
    renderDigits(document.getElementById("seconds"), seconds, 2);
}

updateCountdown();
setInterval(updateCountdown, 1000);
