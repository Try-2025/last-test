export const getMessages = (req, res) => {
    res.json({
        success: true,
        messages: [
            { id: 1, text: "Hello" },
            { id: 2, text: "This is dummy chat" }
        ]
    });
};

export const sendMessage = (req, res) => {
    const { text } = req.body;

    res.json({
        success: true,
        message: "Message received",
        data: { text }
    });
};