import mailgen from "mailgen";

const emailVerificationMailContent = (username, verificationURL) => {
  return {
    body: {
      name: username,
      intro: "Welcome to our application! We're excited to have you on board.",
      action: {
        instructions:
          "To verify your email address, please click the button below:",
        button: {
          color: "#22BC66",
          text: "Verify your Email",
          link: verificationURL,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we're always happy to assist.",
    },
  };
};

const forgotPasswordMailContent = (username, passwordResetURL) => {
  return {
    body: {
      name: username,
      intro: "We received a request to reset your password of your account.",
      action: {
        instructions:
          "To reset your password, please click the button below:",
        button: {
          color: "#FF0000",
          text: "Reset your Password",
          link: passwordResetURL,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we're always happy to assist.",
    },
  };
};


export {emailVerificationMailContent, forgotPasswordMailContent};