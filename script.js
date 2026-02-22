document.addEventListener("DOMContentLoaded", function() {
    function onLeave(id) {
        document.getElementById(id).classList.add("contracting")
    }

    document.getElementById("div1").addEventListener("mouseleave", () => onLeave("div1"))
    document.getElementById("div2").addEventListener("mouseleave", () => onLeave("div2"))
    document.getElementById("div3").addEventListener("mouseleave", () => onLeave("div3"))
})