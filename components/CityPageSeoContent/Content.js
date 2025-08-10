import React, { useState } from "react";
import styles from "./Content.module.css";
import Link from "next/link";

function Content({ city }) {
  const [show, setShow] = useState(true);
  return (
    <div className={styles.city__content__wrapper}>
      <h2>
        Best Diagnostic Centre In
        <span> {city}</span>
      </h2>
      <h4>Quality Diagnostic Matters!</h4>
      <p>
        Diagnostics is indispensable in the medical domain, which people often
        overlook. However, it is vital, as a doctor&rsquo;s treatment heavily
        relies on the reports provided by these diagnostic centers. Hence, one
        should be extra careful while choosing the&nbsp;
        <strong>
          best Diagnostic Centre in <span>{city}.</span>
        </strong>
      </p>
      <p>
        In today&rsquo;s age of rapid medical advancement, diagnostic labs are
        no less of a boon. It enables one to avail different tests to diagnose
        varied clinical issues while there is still time.
      </p>
      <p>
        Quality diagnostic is essential to get a detailed insight and dissipate
        all doubts related to health. It has made it possible for healthcare
        professionals to look thoroughly into the condition of the patients and
        come to meaningful conclusions.
      </p>

      {show && (
        <>
          <h4>
            Choose The Best Diagnostic Centre In Countless Options Available
          </h4>
          <p>
            Nowadays, diagnostic centers are at every nook and corner of the
            city, and choosing the best among them is easier said than done.
            However, if you want accurate reports, you can only rely on people
            who need to make the selection carefully. So, if you are searching
            for the&nbsp;
            <strong>
              best Diagnostic Centre in <span>{city}</span>
            </strong>
            , Redcliffe Labs is undeniably the one you can choose without going
            wrong. Here is a list of qualities that stand us ahead of the
            competition.
          </p>
          <ul>
            <li>
              <p>
                <strong>Experienced Medical Practitioners:</strong>
                &nbsp;The expertise and excellence of our medical professionals
                are our biggest strength that enables us to sail through all
                complications and provide high-quality testing to all our
                clients. From trained phlebotomists to pathologists conducting
                the test and processing the results, all our team members are
                well-versed with years of medical experience as well as
                interpersonal skills. It enables us to optimize patients&rsquo;
                experience and offer clients the best.
              </p>
            </li>
            <li>
              <p>
                <strong>Timeliness Of Reports:</strong>
                &nbsp;Time is valuable, especially when it comes to diagnostic
                test reports. Therefore, being the &nbsp;best lab for a{" "}
                <strong>
                  <Link href={`${city}/tests`} passHref>
                    blood test in <span>{city}</span>
                  </Link>
                </strong>
                , we keep our commitment to provide information on time intact,
                which could save one from severities and help them get the
                treatment just in time.
              </p>
            </li>
            <li>
              <p>
                <strong>Accurate Reports:</strong>
                &nbsp;Accuracy is the most imperative parameter in diagnosis, as
                the treatment provided by doctors depends on it. Hence, we
                handle samples or testing with utmost care to ensure that the
                quality and precision of the test reports will not get
                compromised.
              </p>
            </li>
            <li>
              <p>
                <strong>Ultra Modern Technology:</strong>
                &nbsp;The diagnostic domain is growing with each passing day,
                and we work on our toes to keep up with it. As the&nbsp;
                <strong>
                  best pathology lab in <span>{city}</span>
                </strong>
                , we use the latest diagnostic technology to keep testing
                standards intact and provide an exceptional experience to every
                individual.
              </p>
            </li>
            <li>
              <p>
                <strong>Numerous Health Tests And Packages:</strong>
                &nbsp;We aim to eliminate the hassle for our customers. Hence,
                provide different health tests and packages customized to varied
                requirements. We offer multiple medical diagnoses under a single
                roof.
              </p>
            </li>
            <li>
              <p>
                <strong>Affordable Cost:</strong>
                &nbsp;We believe quality diagnostics shouldn&rsquo;t be
                budget-breaking. Thus, we make our services accessible to a
                broader audience at wallet-friendly prices. We keep the quality
                of our diagnostic high and cost to the lowest possible so you
                can get tested within your budget.
              </p>
            </li>
            <li>
              <p>
                <strong>Credibility:</strong>
                &nbsp;We are not just bragging about being the best, but we are
                one of the&nbsp;
                <strong>
                  top diagnostic centres in <span>{city}</span>
                </strong>
                , with all the necessary affiliations from authorized sources.
                Moreover, our credibility in the niche gives us an upper hand in
                offering remarkable diagnostic services.
              </p>
            </li>
            <li>
              <p>
                <strong>Diagnostic At Your Doorstep:</strong>
                &nbsp;Our name is well-acclaimed in the domain for bringing
                diagnostics available to your doorstep. We have a soft-spoken
                yet highly professional team to provide home sample collection
                so you can get tested from the comfort of your home with the
                greatest care and convenience.
              </p>
            </li>
            <li>
              <p>
                <strong>Client-Centric Approach:</strong>
                &nbsp;We always prioritize customer convenience and offer
                multiple facilities, including online booking, home sample
                collection, online reports, and more. We go beyond our
                conventional boundaries to maintain their satisfaction and
                ensure they get no chance to complain.
              </p>
            </li>
            <li>
              <p>
                <strong>Maintain Patient Confidentiality:</strong>
                &nbsp;We value your trust and confidence in us and maintain data
                confidentiality at all stages. Moreover, we follow ethical
                practices and maintain utmost transparency to offer the best
                diagnostic services to our clients.
              </p>
            </li>
            <li>
              <p>
                <strong>Safe & Secure Sample Storage:</strong>
                &nbsp;Collecting and storing the sample is critical to ensure
                accurate analysis. Therefore, we appropriately store the
                collected sample at the desired temperature to preserve it
                during transportation.
              </p>
            </li>
            <li>
              <p>
                <strong>Report Consultation:</strong>
                &nbsp;Your health is vital to us, and we, therefore, provide a
                Free Report Consultation to discuss the reports. It helps
                doctors prescribe treatment before a disease takes a devastating
                turn.
              </p>
            </li>
            <li>
              <p>
                <strong>Reports As Per NABL and ISO Guidelines:</strong>
                &nbsp;We ensure that all our test reports are according to NABL
                and ISO guidelines. It enables us to keep the test accuracy
                intact.
              </p>
            </li>
            <li>
              <p>
                <strong>Follow Hygiene Measures:</strong>
                &nbsp;We thoroughly follow hygiene measures to improve safety
                and efficiency for minimizing risks and efficient laboratory
                operations with minimum error probabilities.
              </p>
            </li>
          </ul>
          <h4>Bringing Diagnostic Care Closer To Customers</h4>
          <p>
            Spending hours in long queues for a diagnosis is a thing of the
            past. The time has changed; we now bring diagnostics to your
            doorstep. Being the&nbsp;
            <strong>
              best Pathology Lab in <span>{city}</span>
            </strong>
            , we aim to make diagnostic care accessible to every individual with
            our home sample collection facility. You can book a test from all
            the health tests and packages available from any part of the city,
            and our team will reach you to collect samples within the promised
            time frame. We aspire to become the name that strikes the mind of
            every individual looking for a diagnostic service in{" "}
            <span> {city} </span>.
          </p>
          <h4>Redefining The Diagnostic To Help One Stay Ahead Of Diseases</h4>
          <p>
            Early diagnostics is a true game-changer and is better than delayed
            ones. Therefore, being the&nbsp;best Pathlabs in
            <span>{city}</span>, we make diagnostic care accessible to help one
            get tested before the eleventh hour. By detecting the ailment early,
            it becomes easier for one to safeguard their fitness and sail over
            difficulties.
          </p>
          <h4>Make Early Diagnosis A Habit</h4>
          <p>
            Nothing matters in this materialistic world than health. So, no
            matter how tight your schedule is, never underestimate your
            wellness. The advancement in the diagnostic has revolutionized the
            healthcare sector, as it helps the doctor detect underlying diseases
            that can be catastrophic if not addressed or managed in time.
          </p>
          <h4>
            Popular Health Tests And Packages That You Can Book With Redcliffe
            Labs:
          </h4>
          <ul>
            <li>
              <p>
                <strong>
                  {" "}
                  <Link href={`${city}/tests/liver-function-test-lft`}>
                    LFT Test:
                  </Link>{" "}
                </strong>
                &nbsp;1 in 5 individuals is affected with liver diseases, and it
                is the tenth most common cause of death all over the country.
                Whether we accept it or not, early diagnosis can significantly
                decline the mortality rate due to liver disorders. A routine LFT
                or Liver Function Test can make it possible to examine the
                problem in its initial stage so one can get treatment in time.
              </p>
            </li>
            <li>
              <p>
                <strong>
                  {" "}
                  <Link href={`${city}/tests/kidney-function-test-kft`}>
                    KFT Test:
                  </Link>
                </strong>
                &nbsp;The incidence of kidney disorders has increased over the
                years and is taking more lives than other diseases.
                Approximately 7.85 million people are currently suffering from
                kidney diseases. Early diagnosis is the key with which one can
                decline their risk of being in the category.
              </p>
            </li>
            <li>
              <p>
                <strong>
                  <Link href={`${city}/tests/thyroid-test`}>Thyroid Test:</Link>
                </strong>
                &nbsp;Approximately 1 in 10 adults in India have thyroid
                disorders. The disease is manageable if addressed early, and
                thus, a timely diagnosis from a reliable diagnostic lab is
                essential to diminish your risks.
              </p>
            </li>
            <li>
              <p>
                <strong>
                  {" "}
                  <Link href={`${city}/tests/hiv-early-detection-test`}>
                    Hiv Test:
                  </Link>
                </strong>
                &nbsp;HIV has claimed 40.1 million lives so far. Since no cure
                for the disease is available yet, it is significant to diagnose
                it to identify the infection early and help one get the
                treatment before it reaches the severe stage.
              </p>
            </li>
            <li>
              <p>
                <strong>
                  <Link href={`${city}/package/blood-sugar-test-package`}>
                    Blood Sugar Test:
                  </Link>
                </strong>
                &nbsp;It&rsquo;s hard to accept, but the truth is, 1 in 2 people
                don&rsquo;t know that they have diabetes. Therefore, it is
                essential to consider the diagnosis seriously to detect and
                manage the condition before it becomes problematic.
              </p>
            </li>
          </ul>
          <p>
            The list doesn&rsquo;t end here; there are over 3600+ tests that you
            can book with Redcliffe Labs, the&nbsp;
            <strong>
              best Diagnostic Centre in <span>{city}</span> .
            </strong>
          </p>
          <h4>Quality Testing At Competitive Pricing!</h4>
          <p>
            Being the&nbsp;
            <strong>
              best Diagnostic Centre in <span>{city}</span>
            </strong>
            , we believe diagnostics should not just be dependable but
            affordable too. With this thought in mind, we tailor the test
            according to customer requirements and budgets.
          </p>
          <h4>Available At Your Fingertips!</h4>
          <p>
            Your convenience matters to us! Hence, we make ourselves available
            to our customers at their fingertips. You can book a test online
            directly via our website or mobile app in 1 minute. What else do you
            want? Browse our health tests and packages and book now.
          </p>
        </>
      )}
      {/* <button onClick={() => setShow(!show)}>
        Read {show ? "Less" : "More"}
        {">>"}
      </button> */}
    </div>
  );
}

export default Content;
