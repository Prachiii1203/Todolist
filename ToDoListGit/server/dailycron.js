const cron = require('node-cron');
const taskList = require('./model/todoSchema');
const userList = require('./model/userSchema');
const sendMail = require('./mailservice');

cron.schedule("00 8 * * *", async () => {
    console.log("running cron daily...!");

    const todate = new Date().toISOString().split("T")[0];

    try {
        const user = await userList.find();

        for (let u of user) {

            const tasks = await taskList.find({ userId: u._id, date: todate });

            if (tasks.length > 0) {
                let msg = "<h3>Task for today</h3><ul>"

                tasks.forEach((t) => {
                    msg += "<li>" + t.task + "</li>";
                });

                msg += "</ul>";

                await sendMail(u.email, "Your daily task", msg);
            }
        }
        console.log("mail send for today");

    } catch (e) {
        console.log("Schedule error : " + e);

    }

});