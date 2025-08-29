const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const USER_ID = "krishna_shah_20062004"; 
const EMAIL = "krishnamshah20@gmail.com";
const ROLL_NUMBER = "22BCE8184";

function isNumeric(value) {
  return /^-?\d+(\.\d+)?$/.test(value);
}

function processAlphabets(alphabetsArray) {
    let reversedString = alphabetsArray.join('').split('').reverse().join('');
    let alternatingCapsString = '';
    for (let i = 0; i < reversedString.length; i++) {
        if (i % 2 === 0) {
            alternatingCapsString += reversedString[i].toUpperCase();
        } else {
            alternatingCapsString += reversedString[i].toLowerCase();
        }
    }
    return alternatingCapsString;
}

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                user_id: USER_ID,
                email: EMAIL,
                roll_number: ROLL_NUMBER,
                message: "Invalid input: 'data' field is missing or not an array."
            });
        }

        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let numbers_sum = 0;

        data.forEach(item => {
            const alphaRegex = /^[a-zA-Z]+$/;
            if (alphaRegex.test(item)) {
                alphabets.push(...item.split('').map(char => char.toUpperCase()));
            } 
            else if (isNumeric(item)) {
                const num = parseInt(item, 10);
                numbers_sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(item);
                } else {
                    odd_numbers.push(item);
                }
            } 
            else {
                special_characters.push(item);
            }
        });

        const concat_string = processAlphabets(alphabets);

        const responsePayload = {
            is_success: true,
            user_id: USER_ID,
            email: EMAIL,
            roll_number: ROLL_NUMBER,
            odd_numbers: odd_numbers,
            even_numbers: even_numbers,
            alphabets: alphabets,
            special_characters: special_characters,
            sum: numbers_sum.toString(),
            concat_string: concat_string,
        };

        res.status(200).json(responsePayload);

    } catch (error) {
        console.error("Error processing request:", error);
        res.status(500).json({
            is_success: false,
            user_id: USER_ID,
            email: EMAIL,
            roll_number: ROLL_NUMBER,
            message: "An internal server error occurred."
        });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});