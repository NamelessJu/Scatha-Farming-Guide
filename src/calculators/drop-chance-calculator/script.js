window.addEventListener('DOMContentLoaded', () => {

    const petDropChanceCommon = 0.0075;


    const resultContainer = document.getElementById('calc-dropchance-result');
    const inputMagicFind = document.getElementById('calc-dropchance-input-mf');
    const inputKills = document.getElementById('calc-dropchance-input-kills');

    const rarities = {
        common: { name: 'Common', class: 'color-white', icon: 'scatha_pet_common.webp' }
    };

    const addEntry = (table, rarity, chance, extraInfo = '') => {
        let row = document.createElement('tr');

        let column1 = document.createElement('td');
        let icon = document.createElement('img');
        icon.classList.add("icon", "no-shadow");
        icon.src = `src/calculators/drop-chance-calculator/${rarity.icon}`;
        column1.appendChild(icon);
        column1.appendChild(document.createTextNode(` ${rarity.name}:`));
        column1.classList.add(rarity.class);
        row.appendChild(column1);
        let column2 = document.createElement('td');
        column2.innerText = (Math.round(chance * 10000) / 100) + '%';
        row.appendChild(column2);
        let column3 = document.createElement('td');
        let em = document.createElement('em');
        em.innerText = extraInfo;
        column3.appendChild(em);
        row.appendChild(column3);

        table.appendChild(row);
    };

    const readInput = (input, minimum = 0, allowDecimals = true) => {
        return readNumberInput(input, minimum, Infinity, allowDecimals, minimum);
    };

    const calculateDropChance = (initialChance, magicFind) => {
        return initialChance * (1 + magicFind/100);
    };

    const calculateAverageKills = chance => {
        return Math.ceil(1/chance);
    };

    const calculate = () => {
        let magicFind = readInput(inputMagicFind);
        let kills = readInput(inputKills, 1, false);

        let commonChance = Math.min(1, calculateDropChance(petDropChanceCommon, magicFind));

        const withKills = kills > 1;
        if (withKills) {
            commonChance = Math.min(0.9999, 1 - Math.pow(1 - commonChance, kills));
        }


        while (resultContainer.firstChild) {
            resultContainer.removeChild(resultContainer.lastChild);
        }

        let table = document.createElement('table');
        addEntry(table, rarities.common, commonChance, !withKills ? `(${calculateAverageKills(commonChance)} kills on average)` : '');
        resultContainer.appendChild(table);
    };

    const inputChangeHandler = () => calculate();
    inputMagicFind.addEventListener('input', inputChangeHandler);
    inputKills.addEventListener('input', inputChangeHandler);

    calculate();
});