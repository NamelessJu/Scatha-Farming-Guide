window.addEventListener('DOMContentLoaded', () => {

    const petDropChanceCommon = 0.0075;


    const resultContainer = document.getElementById('calc-shurikenmoney-result');
    const inputPetPrice = document.getElementById('calc-shurikenmoney-input-petprice');

    function readInput(input) {
        return readNumberInput(input, 0, Infinity, true, 0);
    }

    function calculate() {
        let petPrice = readInput(inputPetPrice) * 1_000_000;

        let shurikenMoney = (
                petPrice/(1/(petDropChanceCommon*1.05))
                -
                petPrice/(1/(petDropChanceCommon))
            );

        resultContainer.innerText = Math.round(shurikenMoney * 100) / 100_000;
    }

    const inputChangeHandler = () => calculate();
    inputPetPrice.addEventListener('input', inputChangeHandler);

    calculate();
});