import React, { useState, useEffect } from "react";
import styles from "./privacy.module.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import Head from "next/head";

function PrivacyPolicy() {
  const [userAgent, setUserAgent] = useState("");

  useEffect(() => {
    if (typeof window !== undefined) {
      setUserAgent(window.navigator.userAgent);
    }

    window.scroll({
      top: 0,
      // left: 100,
      behavior: "smooth",
    });
  }, []);

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Android App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  return (
    <>
      <Head>
        <title>Privacy Policy: Read Now to know our Policies better.</title>
        <meta
          name="description"
          content="Privacy Policy - This Privacy Policy is a substantial part of the contractual conformity between you and redcliffelabs.com. Read Now to know our Policies better."
        />
      </Head>

      {getUserAgent(userAgent) !== "Android App" && (
        <>
          <Header />
          <div
            className={styles.HeroWrapper}
            image="/static/media/page-title-bg.fc1ff722.png"
          >
            <div className={styles.container}>
              <div className={styles.content}>
                <h2>REDCLIFFE LABS PRIVACY POLICY</h2>
                <ul>
                  <li>
                    <Link href="/">Home</Link>{" "}
                  </li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
      <div className={styles.privacy__policy__container}>
        <div className={styles.section}>
          <h4>Information Collected by Redcliffe Labs</h4>
          <p>
            Information collected by Redcliffe Lifetech Pvt Ltd and its
            subsidiaries.
          </p>
          <p>
            This Privacy Policy is a substantial part of the contractual
            conformity between you and Redcliffe Lifetech Pvt Ltd hereinafter
            referred to as (&quot;redcliffelabs.com,&quot; “Redcliffe Labs,”
            &quot;Redcliffe Lifetech,&quot; &quot;us,&quot; &quot;we,&quot;
            &quot;our,&quot; &quot;Company,&quot; &quot;Website&quot;), which
            you agree to while using/browsing/ visiting “redcliffelabs.com”
            Website or elsewhere or used any other technology system or gateway
            offered by Redcliffe Labs (which owns and operates
            redcliffelabs.com) or its affiliates. This Policy ascertains how we
            and/or our vendors/partners/authorized collection centres gather,
            protect, use, and store your data. You have consented to Redcliffe
            processing your data as per the applicable data privacy law.
          </p>
          <p>
            Company Policy precisely presents how the Company collects your
            personal data. You agree to allow access to the Company. Kindly read
            our Privacy Policy carefully.
          </p>
          <p>
            If you have any questions regarding the Privacy Policy mentioned
            herein, you can contact our team at
            data.grievance@redcliffelabs.com.
          </p>
        </div>

        <div className={styles.section}>
          <h4>Information shared by the Users</h4>
          <p>
            We gather the following &quot;personal information&quot; about users
            where they voluntarily agree to provide it to us through our
            website/app/call centre/whatsapp/collection centre or any other
            communication channel:
          </p>
          <ul>
            <li>Acknowledgment</li>
            <li>First Name, Last Name</li>
            <li>Email details (Email id)</li>
            <li>Disease Symptoms</li>
            <li>Age</li>
            <li>Gender</li>
            <li>Location/Address</li>
            <li>Phone Number</li>
            <li>Postal Code</li>
            <li>
              Financial Information; online transaction details, bank account
              details
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4>How we use your information</h4>
          <p>
            Company gathers your personal information for various business
            requirements. It includes, but is not limited to:
          </p>

          <ul>
            <li>
              Examine and provide report results for the tests desired by the
              patient/user.
            </li>
            <li>Resolve your queries for service, support, or assistance.</li>
            <li>
              Information related to age & gender to give reports accurately.
            </li>
            <li>Provide, preserve and improve our services.</li>
            <li>
              Maintain social history as directed by prevailing law or policy.
            </li>
            <li>
              Analyze our services and products and carry out customer surveys &
              research in order to understand our user/customer needs.To permit
              debugging, testing, and otherwise control of our platforms.
            </li>
            <li>
              We may also use your information to access your data stored by
              third-party platforms, including social media sites like
              (Facebook, Instagram, Twitter, Truecaller, LinkedIn, etc.)
            </li>
            <li>
              To provide you with information about services we consider similar
              to those that you are already using, or have enquired about, or
              may interest you. If you are a registered user, we will contact
              you by electronic means (e-mail or SMS or Whatsapp or telephone or
              other internet based instant messaging systems) with information
              about these services.
            </li>
            <li>
              To understand our users/customers (what they do on our Services,
              what features they like, how they use them, etc.), improve the
              content and features of our Services (such as by personalizing
              content to your interests), process and complete your
              transactions, make special offers, provide customer support,
              process and respond to your queries.
            </li>
            <li>
              To allow you to participate in interactive features of our
              Services, if any or
            </li>
            <li>
              To measure or understand the effectiveness of advertising we serve
              to you and others, and to deliver relevant targeted advertising to
              you.
            </li>
          </ul>

          <h5>How we use your email address and phone number</h5>
          <ul>
            <li>Registration confirmation and password reminder.</li>
            <li>
              Communication related to booking information, delivery
              information, etc.
            </li>
            <li>
              Occasional offers, if any, send exclusive offers and information
              regarding new product launches, Services, and general info.
            </li>
            <li>
              Company doesn't disclose its users' personal information to any
              third party unless:
              <ul>
                <li>
                  It is essential for providing services, or you have allowed us
                  to do so,
                </li>
                <li>
                  We are legally eligible to do so, i.e., in fulfilling
                  regulatory needs or in complying with a court order or other
                  legal/quasi-permissible process, or
                </li>
                <li>
                  It is important to protect and secure the rights or property
                  of this website. We are not liable for any personal
                  information which is usually accessible to the general public.
                </li>
              </ul>
            </li>
            <li>
              By agreeing to this Privacy Policy, you are also allowing us to
              share or aggregate non-personal data about website usage with
              certain third parties. This summative information does not
              comprise.
            </li>
            <li>
              Any personal data about the users. We take ample measures to
              ensure that our third parties take up the practical and sensible
              level of security processes to ensure the safety of users' data.
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4>Collection, Use, Storage, and Transfer of Personal Data</h4>
          <p>
            We will only collect, use, store and Transfer your Customer
            Information as permitted under applicable law or pursuant to
            contractual obligations. Most commonly, we will use your Customer
            Information to perform the Services or to comply with a
            legal/contractual obligation. We use your Customer Information
            without limitation, for the following purposes:
          </p>
          <ul>
            <li>
              to verify your identity to register you as a Customer, and create
              and operate your account(s) with us;
            </li>
            <li>to provide the Services to you;</li>
            <li>to comply with legal obligations;</li>
            <li>
              to administer and protect our business and the Services, including
              for troubleshooting, data analysis, system testing, and performing
              internal operations;
            </li>
            <li>for risk control, fraud detection, and prevention;</li>
            <li>
              to perform our obligations that arise out of the arrangement we
              are about to enter or have entered with you;
            </li>
            <li>
              to respond to court orders, establish or exercise our legal
              rights, or defend ourselves against legal claims;
            </li>
            <li>
              to improve customer service to effectively respond to your service
              requests and support needs;
            </li>
            <li>
              to improve the functionality of our Services based on the
              information and feedback we receive from you;
            </li>
            <li>
              to send notifications to manage our relationship with you
              including to notify you of changes to our Services, send you
              information and updates pertaining to the Services you have
              availed, and to receive occasional company news and updates
              related to us or the Services;
            </li>
            <li>to monitor trends and personalize your experience;</li>
            <li>to market and advertise the Services to you;</li>
            <li>
              to engage with customers with relevant health trends, tips and
              recommendations;
            </li>
            <li>to improve our business;</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4>Prominent Disclosure & Privacy Policy:</h4>
          <p>
            Company Website and Application might include service pages that
            request access to the user's technical and device information, which
            shall always be dealt with per the company’s privacy policy in
            consonance with the application data protection laws. Agreeing to
            the privacy policy, you consent to the following terms and
            conditions:
          </p>
          <ul>
            <li>
              <strong>
                GPS Location from Access_Coarse_Location & Access_Fine_Location:
              </strong>{" "}
              <br />
              The app requests the GPS location for an improved user experience.
              The apps with location-based capabilities need permission to send
              notifications and use the location of your device. They will be
              limited if you don’t grant ‘Always’ location permission and
              permission to send notifications. The ‘When in Use’ permission
              allows for some functionality, but it’s not enough if you want to
              use the app when it’s not open fully. Location data is helpful for
              healthcare applications like Redcliffe Lifetech to get the home
              sample collection precisely done, share the data of nearby
              collection centers, pathology Lifetech, and deliver the offline
              reports to the exact address as and when required. However, we are
              not responsible if there is any data breach by the network or
              service provider.
            </li>

            <li>
              <strong>
                Files, Images, and Videos from Read_Internal_Location or
                Read_External_Location:
              </strong>{" "}
              <br />
              Some pages of the healthcare app might need access to pictures,
              videos, or documents to allow you to take full advantage of the
              functionality they provide. For example, in the case of diagnostic
              services, granting file permissions from external and internal
              drives might help you upload the prescriptions and store the
              downloaded reports in your system. We ensure that all your data is
              intact and shared as per the requirements seeking your permission,
              but if it is a third-party data breach or due to malfunction of
              any of the unprotected applications in your phone hindering with
              the safe and secure functioning of our application, we will not
              seek any responsibility for the same.
            </li>
            <li>
              <strong>Sim Serial Number From the Read_Phone State:</strong>{" "}
              <br />
              To protect the persistent device identifiers (IMEI/MEID, IMSI,
              SIM, and build serial) behind the READ_PHONE_STATE runtime
              permission, the Redcliffe Lifetech healthcare app does not invade
              the privacy and keeps your sim’s security intact.
            </li>
            <li>
              <strong>Automatic OTP Verification:</strong> <br />
              We are committed to providing a secure and seamless login
              experience for our users. As part of this commitment, we have
              implemented automatic OTP (One-Time Password) verification on our
              website/app. This feature enhances the security of your account
              and streamlines the login process, ensuring that your personal
              information is protected. By using our services, you agree to the
              automated OTP verification process. We may collect and use your
              mobile phone number for OTP delivery and verification purposes.
              Rest assured that we treat your personal information with the
              utmost care and adhere to our privacy policies and security
              standards to safeguard your data.
            </li>
            <li>
              <strong>SSID/BSSID from Access WI-Fi State:</strong> <br />
              SSID/BSSID is used for management and maintenance. The app can get
              your location by tracking SSID/BSSID while you're actively
              connected to the Wi-Fi network. If you find it unnecessary to
              share your location and protect your privacy, access to SSID/BSSID
              can be covered by changing the location permission. Redcliffe
              Lifetech’ app doesn't obtain your location without consent. If you
              grant permission to location, it signifies you agree to all our
              privacy policy terms and conditions.
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4>
            Your Rights under the Digital Personal Data Protection Act, 2023
          </h4>
          <ul>
            <li>
              Digital Personal Data Protection Act, 2023 (DPDP Act) has provided
              the below rights:
              <ul>
                <li>
                  Notice: Every request made to a User/Client/Customer for
                  consent shall be accompanied or preceded by a notice given by
                  the Company to the User/Client/Customer. In case the
                  User/Client/Customer is a Child or a person with disability,
                  the Company shall ensure to take verifiable consent from the
                  Parent/Guardian.
                </li>
                <li>
                  Access: User/Client/Customer shall have the right to obtain
                  Personal data that has been obtained by the Company with their
                  Consent.
                </li>
                <li>
                  Correction: User/Client/Customer shall have the right to
                  request the Company to make corrections to the personal data
                  provided to the Company.
                </li>
                <li>
                  Erasure: User/Client/Customer shall have the right to request
                  the Company to delete the personal data provided to the
                  Company.
                </li>
                <li>
                  Grievance Redressal: User/Client/Customer shall have the right
                  to have readily available means of grievance redressal
                  provided by a Company in respect of any act or omission
                  regarding the performance of its obligations in relation to
                  the personal data.
                </li>
                <li>
                  Nomination: User/Client/Customer shall have the right to
                  nominate any other individual, who shall, in the event of
                  death or incapacity of the User/Client/Customer, exercise the
                  rights of the User/Client/Customer.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4>Data Protection, Privacy & Grievance Support</h4>
          <p>
            For any enquiry or complaint on how we manage, collect, store, and
            use your personal information, or to seek to exercise your privacy
            rights in regard to the personal information stored by the company,
            you may contact our Grievance Support Committee at
            data.grievance@redcliffelabs.com
          </p>
          <p>
            Satish Ojha acts as the appointed Consent Manager & Grievance
            Officer on behalf of the company. As the designated officer, he is
            the primary point of contact to facilitate Data Principals' rights,
            enabling them to provide, manage, review, and withdraw their consent
            regarding the processing of personal data. He ensures that a
            transparent, accessible, and interoperable platform is available for
            Data Principals to exercise their rights in accordance with the
            applicable data protection laws and regulations.
          </p>
        </div>

        <div className={styles.section}>
          <h4>Grievance Committee</h4>
          <p>
            A dedicated Grievance Committee comprising a professional team from
            diverse verticals within our organization is set up. This committee
            collaborates internally to address and handle grievances raised by
            the Data Principals at any point in time. The Grievance Committee
            serves as the core team responsible for managing and resolving
            grievances.
          </p>
          <p>
            The Grievance Committee complies with our internal policies,
            procedures, and applicable data protection laws to ensure effective
            and fair resolution of grievances concerning the processing of
            personal data.
          </p>
        </div>

        <div className={styles.section}>
          <h4>How we access your reports or data</h4>
          <ul>
            <li>
              In some cases, patients' reports and information is shared with
              physicians or healthcare professionals for proper diagnosis and
              treatment.
            </li>
            <li>
              Patients' report is used for billing purposes, and we may also
              share it with insurance companies, healthcare departments,
              physicians for payment rationale. We ensure that patients' privacy
              is protected in the process.
            </li>
            <li>
              We may access your information or reports to carry our
              healthcare-related activities like performing a quality check for
              testing and quality analyses purposes.
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4>Links to third-party websites</h4>
          <p>
            On our website, you will come across several links to third-party
            platforms. These links may be our company, or they may appear as
            content that other users generate. These linked third-party
            platforms are not under our control and thus we are not accountable
            for their actions. Before providing your data through any other
            website, you should analyze the terms and conditions of that
            website.
          </p>
        </div>

        <div className={styles.section}>
          <h4>Transfer of user data</h4>
          <p>
            We may transfer the data shared by you in the event of a transfer of
            ownership of Redcliffe Lifetech or the attainment of substantially
            all the assets of Redcliffe Lifetech related to the owner who
            collected such information, like acquisition by or a merger with
            another company. When any such thing happens, Redcliffe Lifetech
            will inform users who have provided email addresses.
          </p>
        </div>

        <div className={styles.section}>
          <h4>Amendments to the Privacy Policy</h4>
          <p>
            Redcliffe Lifetech reserves all the rights to amend or bring
            modifications/changes to this Privacy Policy, and any of its other
            processes regarding the treatment of data collected through the
            Website, without prior notice. Any alterations to this Privacy
            Policy will become effective upon posting the modified Privacy
            Policy on the Website.
          </p>
        </div>

        <div className={styles.section}>
          <h4>Cookies Policy</h4>
          <p>
            When you use services offered by Redcliffe Lifetech, it sends
            "cookies" to your device or computer when you access the Website and
            the Services such cookies as explained here. The services use
            cookies to advance the quality of our website, build
            recommendations, and make the experiences for the users easier for
            our members. Cookies are small text file recorded on users' hard
            drive or smartphone that classifies them as inimitable users and
            comprises certain information about their specific login session or
            use of the Services.
          </p>
        </div>

        <div className={styles.section}>
          <h4>Firebase</h4>
          <p>
            Firebase provided by Google is used by RedcliffeLifetech to collect
            the data from the mobile app in order to effectively evaluate the
            use of app and app crash reports. More Information: Firebase Privacy
            Policy(link - https://firebase.google.com/support/privacy)
          </p>
        </div>

        <div className={styles.section}>
          <h4>MoEngage</h4>
          <p>
            This Privacy Policy is applicable to personal information/phone
            numbers, or any critical information shared with MoEngage to provide
            better experience and services to customers, including information
            that is of a confidential nature belonging to the customers,
            potential customers, and other users of the services of Redcliffe
            Lifetech Private Limited, its affiliates and group companies. We
            ensure that that any recipients of Customer Information that we
            transfer are subject to suitable confidentiality obligations and
            access to and processing of Customer Information is in accordance
            with applicable laws/internal policies in respect of the storage and
            transfer of Customer Information.
          </p>
        </div>

        <div className={styles.section}>
          <h4>Contact Us</h4>
          <p>
            You can contact us for any queries regarding our terms of service or
            privacy policy to resolve your questions. You can also submit your
            request or query regarding our terms of services or privacy policy
            at: data.grievance@redcliffelabs.com
          </p>
        </div>

        <div className={styles.section}>
          <h4>Office Address</h4>
          <p>
            H-55, Sector 63 Road, A Block, Electronic City, Noida, Uttar Pradesh
            201301.
          </p>
        </div>
      </div>
      {getUserAgent(userAgent) !== "Android App" && <Footer />}
    </>
  );
}

export default PrivacyPolicy;
