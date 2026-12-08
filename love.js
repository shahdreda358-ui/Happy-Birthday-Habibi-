
const loveText = document.getElementById("loveText");
const nextBtn = document.getElementById("nextBtn");

const pages = [
    {
        message: "بدي تعرف اني بحبك كتير، وما لقيت أحلى من هي الفكرة أعملها ونجمع صورنا مع بعض الله يخليلي ياك❤️❤️❤️",
        nextPage: "love2.html"
    },
    {
        message: `كل عام ورفيق دربي بألف خير♥️🎂
عيد ميلاد سعيد يا أغلى إنسان على قلبي♥️♥️
يا رب تكون هالسنة بداية لكل إشي حلو بحياتك، وتحقق فيها كل أحلامك وأمنياتك، وأشوفك دايماً ناجح ومبسوط ومرتاح.
شكراً لأنك كنت معي ولأنك دايماً معي وشكراً على كل لحظة حلوة عشناها سوا، وعلى اهتمامك، وجودك بحياتي نعمة وكل يوم بحمد الله عليك`,
        nextPage: "love3.html"
    },
    {
        message: `كتير كنت حابة اكون معك بيوم ميلادك وأشاركك هاللحظة🥺
بتمنى ربنا ما يضيعلك كل التعب الي بتتعبه.
بتمنى دايماً تضلك أنسان شغوف بهي الحياة.
بتمنى نضل طول العمر مع بعض.
بتمنى العيد الجاي نكون مع بعض ببيتنا.
بتمنى ربنا دايمًا يخليك أنسان مبسوط بهي الحياة ودايماً مبسطني.
بتمنى دايماً تضلك أنت لانه انا حبيتك لانك أنت.
بتمنى نعيش مع بعض كل التفاصيل الي بنحلم فيها.
بتمنى أكون من أجمل الاشياء الي صارت بحياتك كيف أنت اجمل الاشياء الي صارت بحياتي.`,
        nextPage: "love4.html"
    },
    {
        message: `كل عام وانت بألف خير يا اجمل هدية من الله♥️
بحبك يا شريك حياتي♥️♥️
  الله يخلينا لبعض ♥️♥️`,
        nextPage: "Photo.html"
    }
];

const currentPage = Number(document.body.dataset.lovePage);
const page = pages[currentPage - 1];
const lines = page.message.trim().split(/\n/);

let index = 0;
let lineIndex = 0;

function typeWord() {
    const words = lines[lineIndex].trim().split(/\s+/).filter(Boolean);

    if (index < words.length) {

        loveText.textContent += words[index] + (index < words.length - 1 ? " " : "");

        index++;

        setTimeout(typeWord, 250);

    } else if (lineIndex < lines.length - 1) {

        loveText.textContent += "\n";
        lineIndex++;
        index = 0;

        setTimeout(typeWord, 250);

    } else {

        nextBtn.style.display = "block";

    }
}

typeWord();


nextBtn.addEventListener("click", function () {
    window.location.href = page.nextPage;
});