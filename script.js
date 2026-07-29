/* =====================================
   OPEN INVITATION BUTTON
====================================== */

const openButton = document.getElementById("openBtn");

const invitation = document.getElementById("invitation");


openButton.addEventListener(

  "click",

  function () {

    invitation.scrollIntoView({

      behavior: "smooth"

    });

  }

);


/* =====================================
   WEDDING COUNTDOWN
====================================== */

/*
Year: 2026

Month:
January = 0
February = 1
March = 2
April = 3
May = 4
June = 5
July = 6
August = 7
September = 8

Date:
06 September 2026

Time:
11:56 AM
*/

const weddingDate = new Date(

  2026,

  8,

  6,

  11,

  56,

  0

).getTime();


const countdownTimer = setInterval(

  function () {

    const currentTime = new Date().getTime();

    const remainingTime =

    weddingDate - currentTime;


    if (

      remainingTime <= 0

    ) {

      clearInterval(

        countdownTimer

      );


      document.querySelector(

        ".timer"

      ).innerHTML =

      `

      <div class="wedding-day">

        💍

        <br>

        Today is our Wedding Day

        <br>

        ❤️

      </div>

      `;


      return;

    }


    const days = Math.floor(

      remainingTime /

      (

        1000 *

        60 *

        60 *

        24

      )

    );


    const hours = Math.floor(

      (

        remainingTime %

        (

          1000 *

          60 *

          60 *

          24

        )

      )

      /

      (

        1000 *

        60 *

        60

      )

    );


    const minutes = Math.floor(

      (

        remainingTime %

        (

          1000 *

          60 *

          60

        )

      )

      /

      (

        1000 *

        60

      )

    );


    const seconds = Math.floor(

      (

        remainingTime %

        (

          1000 *

          60

        )

      )

      /

      1000

    );


    document.getElementById(

      "days"

    ).textContent =

    String(

      days

    ).padStart(

      2,

      "0"

    );


    document.getElementById(

      "hours"

    ).textContent =

    String(

      hours

    ).padStart(

      2,

      "0"

    );


    document.getElementById(

      "minutes"

    ).textContent =

    String(

      minutes

    ).padStart(

      2,

      "0"

    );


    document.getElementById(

      "seconds"

    ).textContent =

    String(

      seconds

    ).padStart(

      2,

      "0"

    );


  },

  1000

);