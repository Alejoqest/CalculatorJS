# Calculator

A calculator app made by [Alejoqest](https://github.com/Alejoqest).

### Table of contents
- [Calculator](#calculator)
    - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [Build with:](#build-with)
  - [Usage](#usage)
  - [Features](#features)
  - [To Take In Consideration](#to-take-in-consideration)
  - [Set Up](#set-up)
    - [Installation](#installation)
  - [Thank you for reading!](#thank-you-for-reading)

## Overview

This a calculator application made in HTML, CSS and vanilla JS. It has some of the most basic arithmatic.

The app is in the Spanish language for ease when coding.

### Build with:

- **HTML5** - the main page.
- **CSS3** - the styles.
- **Java Script** - the logic.

## Usage

You can access the calculator by simply visiting the [deployed web site](https://calculator-aq7.netlify.app/).

By simply pressing the buttons you can enter you mathematical expressions and use the calculator to perform calculations to get the results.

## Features

- **Basic arithmetic** (addition, subtraction, multiplication, and division) for simple math.
- **'Clear'** and **'Erase'** buttons to erase input mistakes. With the 'Clear' button working in two modes (Complete or entity).
- A **display** to see the previous calculation, this display can be emptied depending of the actions of the user.
- The **history** of operations made (they are stored in the browser local storage), which the user can go back to or erase.
- A **toggle** to make the history appear or disappear, with a small animation.
- **Writable inputs** in application for ease of use, this input is sanited of invalid characters.
- **Error messages** in case of a error.
- **Diferrent style for small width** screens (like vertical phones).
  
## To Take In Consideration

- The system was coded to **avoid giving results with decimals**. *In the future such function can be added.*
- You can **only do basic arithmetic**, so there's no scientific mode. *In the future such function can be added.*
- The calculator is designed to **work with pairs of numbers**, so complex operations are unable to be done, like operations with parentheses. *In the future such function can be added.*
- In case the calculator performs a operations that has an invalid result, like having a decimal number as a result, it will **give a error message**. *In the future such function can be added.* The list of invalids results are as such:
  - Having a negative result.
  - Having a decimal result.
  - Dividing by zero.
- The application main language is spanish, so every error message will be spanish. There's no english. *In the future such function can be added.*

## Set Up

If you want to fork the project.

### Installation

1. Clone the repository.
    ```
    git clone https://github.com/Alejoqest/CalculatorJS.git
    ```
2. Navigate to the folder.
   ```
   cd CalculatorJS
   ```
3. Open ```ìndex.tml``` in your browser.

## Thank you for reading!

I hope this project is useful to anyone who uses it or enjoys tinkering with the code. If you any sort of question or suggestion to make, please contact [me](https://github.com/Alejoqest).

Have a nice day! 

-- A