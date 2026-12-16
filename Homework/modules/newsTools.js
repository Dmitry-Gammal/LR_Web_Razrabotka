function sortAlphabetically(items) {
    const sortedItems = [...items];
    let hasSwappedItems;

    do {
        hasSwappedItems = false;
        let index = 0;

        while (index < sortedItems.length - 1) {
            if (sortedItems[index].localeCompare(sortedItems[index + 1], "ru", {sensitivity: "base"}) > 0) {
                [sortedItems[index], sortedItems[index + 1]] = [sortedItems[index + 1], sortedItems[index]];
                hasSwappedItems = true;
            }
            index += 1;
        }
    } while (hasSwappedItems);

    return sortedItems;
}

export function diff(firstNewsWords, secondNewsWords) {
    const differentWords = [];

    for (const newsWord of firstNewsWords) {
        if (!secondNewsWords.includes(newsWord)) {
            differentWords.push(newsWord);
        }
    }

    return differentWords;
}

export function sort(newsSentence) {
    const newsWords = newsSentence.match(/[\p{L}\p{N}]+/gu) ?? [];
    const sortedNewsWords = newsWords.map((newsWord) => {
        const sortedLetters = sortAlphabetically(Array.from(newsWord.toLocaleLowerCase("ru")));
        const normalizedWord = sortedLetters.join("");
        return normalizedWord.charAt(0).toLocaleUpperCase("ru") + normalizedWord.slice(1);
    });

    return sortAlphabetically(sortedNewsWords).join(" ");
}
