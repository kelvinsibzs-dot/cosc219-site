# COSC 219 – Lab 10: Fetch, JSON & jQuery

When the server returns a 404 error, Fetch does not automatically throw an error. It still returns a response, so I used `response.ok` to check whether the request was successful and throw an error if it was not.

The difference between `.text()` and `.html()` is that `.text()` displays content as plain text, while `.html()` treats the content as HTML markup. I used `.text()` when displaying trail information because it is safer when working with data received from the server.

**AI Use Declaration:** I used ChatGPT to help me understand some concepts, identify errors and debug my code while working on this lab. I reviewed and tested the code to make sure I understood how the different functions work.