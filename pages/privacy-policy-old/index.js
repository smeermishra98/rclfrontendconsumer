import Head from "next/head";
import React, { useState, useEffect } from "react";
import styles from "./privacy.module.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
const Index = (props) => {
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
    <div>
      <Head>
        <title>Privacy Policy: Read Now to know our Policies better.</title>
        <meta
          name="description"
          content="Privacy Policy - This Privacy Policy is a substantial part of the contractual conformity between you and redcliffelabs.com. Read Now to know our Policies better."
        />
      </Head>
      {/* <Meta
            title="Terms of Use - Redcliffe Labs"
            description="Please read these Terms & Conditions carefully before you access any information and utilize Redcliffe Labs services."
            ></Meta> */}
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

      <div className={styles.container}>
        <div className={styles.PrivacyWrapper}>
          <div className={styles.research_details_desc}>
            <h3>Information collected by Redcliffe Labs</h3>
            <p>
              Information collected by Redcliffe Lifetech Pvt Ltd This Privacy
              Policy is a substantial part of the contractual conformity between
              you and Redcliffe Lifetech Pvt Ltd hereinafter referred to as
              ("redcliffelabs.com," “Redcliffe Labs,” "Redcliffe Lifetech,"
              "us," "we," "our," "Company," "Website"), which you agreed to
              while using/browsing/ visiting “redcliffelabs.com” Website or
              elsewhere or used any other technology system or gateway offered
              by Redcliffe Labs (which owns and operates redcliffelabs.com) or
              its affiliates. This Policy ascertains how we or our
              vendors/partners gather, protect, use and store your data. You
              agree to this Privacy Policy when you use our products and
              services on any platform, including the website. If you do not
              agree to this Privacy Policy, you can opt not to use
              redcliffelabs.com website or any of our services.
            </p>
            <p>
              Redcliffe Lifetech Privacy Policy precisely presents how it
              collects users' information and data through
              http://redcliffelabs.com/. You agree to allow access to your
              information by agreeing to Redcliffe Life Diagnostics. Kindly read
              our Privacy Policy carefully.
            </p>
            <p>
              If you have any questions regarding the terms or conditions
              mentioned herein, you can contact Redcliffe Lifetech customer
              support at care@redcliffelabs.com.
            </p>
            <h3>Information shared by the Users</h3>
            <p>
              We gather the following "personal information" about users online
              where they voluntarily agree to provide it to us through our
              website:
            </p>
            <ul>
              <li>
                <p>Acknowledgment</p>
              </li>
              <li>
                <p>First Name, Last Name</p>
              </li>
              <li>
                <p>Email details</p>
              </li>
              <li>
                <p>Age</p>
              </li>
              <li>
                <p>Gender</p>
              </li>
              <li>
                <p>Location</p>
              </li>
              <li>
                <p>Contact Number</p>
              </li>
              <li>
                <p>Postal Code</p>
              </li>
              <li>
                <p>
                  Financial Information - online transaction details,
                  bank account details, email address, and physical address
                </p>
              </li>
            </ul>
            <h3>How we use your information</h3>
            <p>This Privacy Policy is applicable to personal information/phone numbers, or any critical information shared with MoEngage to provide better experience and services to customers, including information that is of a confidential nature belonging to the customers, potential customers, and other users of the services of Redcliffe Lifetech Private Limited, its affiliates and group companies. We ensure that any recipients of Customer Information that we transfer are subject to suitable confidentiality obligations and access to and processing of Customer Information is in accordance with applicable laws/internal policies in respect of the storage and transfer of Customer Information.</p>
            <p>
              Redcliffe Lifetech gathers your personal information for various
              authoritarian and business requirements. It includes, but is not
              limited to:
            </p>

            <ul>
              <li>
                <p>
                  Examine and provide report results for the tests desired by
                  patient
                </p>
              </li>
              <li>
                <p>Resolve your queries for service, support, or assistance</p>
              </li>
              <li>
                <p>
                  Information related to age & gender to give reports accurately
                </p>
              </li>
              <li>
                <p>Provide, preserve and improve our services</p>
              </li>
              <li>
                <p>
                  Maintain social history as directed by prevailing law or
                  policy
                </p>
              </li>
              <li>
                <p>
                  Ensure observance of legal and regulatory needs for deterrence
                  and revelation of frauds and crimes
                </p>
              </li>
              <li>
                <p>
                  Analyze our services and products and carry out customer
                  surveys
                </p>
              </li>
              <li>
                <p>
                  To permit debugging, testing, and otherwise control of our
                  platforms
                </p>
              </li>
              <li>
                <p>
                  We may also use your information to access your data stored by
                  third-party platforms, including social media sites like
                  (Facebook, Instagram, Twitter, Truecaller, LinkedIn, etc.)
                </p>
              </li>
            </ul>
            <h3>How we use your email address and contact number</h3>
            <ul>
              <li>
                <p>Registration confirmation and password reminder</p>
              </li>
              <li>
                <p>
                  Intimation of changes in the privacy policy or terms and
                  condition
                </p>
              </li>
              <li>
                <p>
                  Exceptional communication related to order information,
                  delivery information, etc
                </p>
              </li>
              <li>
                <p>
                  Occasional offers, if any, send exclusive offers and
                  information regarding new product launches, Services and
                  general info
                </p>
              </li>
              <li>
                <p>
                  Redcliffe life diagnostic doesn't disclose its users' personal
                  information to any third party unless:
                </p>
              </li>
              <li>
                <p>
                  It is essential for providing services to, or you have allowed
                  us to do so,
                </p>
              </li>
              <li>
                <p>
                  We are legally eligible to do so, i.e., in fulfilling
                  regulatory needs or agreement to the court order or other
                  legal/quasi-permissible process, or
                </p>
              </li>
              <li>
                <p>
                  It is important to protect and secure the rights or property
                  of this website. We are not liable for any personal
                  information which is usually accessible to the general public.
                </p>
              </li>
              <li>
                <p>
                  By agreeing to this Privacy Policy, you are also allowing us
                  to share or aggregate non-personal data about website usage
                  with certain third parties. This summative information does
                  not comprise
                </p>
              </li>
              <li>
                <p>
                  Any personal data about the users. We take ample measures to
                  ensure that our third parties take up the practical and
                  sensible level of security processes to ensure the safety of
                  users' data.
                </p>
              </li>
            </ul>

            <h3>Collection, Use, Storage, and Transfer of Personal Data:</h3>
            <p>
              There are a few pages on our website that may require your
              personal information to enhance your experience, and we assure to
              use that as per the “Privacy Policy” of the company. While signing
              up with us and allowing access to your information, you agree to
              the following.
            </p>
            <ul>
              <li>
                <p>
                  Redcliffe Lifetech takes no liability for delays due to
                  review, analysis reporting, and third-party service delay,
                  which is outside of our control. We provide no medical advice,
                  and information on our website must not be used as a
                  substitute for professional medical advice, diagnosis, or
                  treatment. Do not delay or disregard your diagnosis or medical
                  assistance required by a qualified healthcare professional.
                </p>
              </li>
              <li>
                <p>
                  Redcliffe Lifetech take no responsibility for any personal or
                  sensitive information shared by the user to Redcliffe Lifetech
                  or any other person acting on Redcliffe Lifetech' behalf.
                </p>
              </li>
              <li>
                <p>
                  The user is responsible for the confidentiality, user’s access
                  account information, sensitive passwords, unauthorized access,
                  or service use via the website. The user’s account and
                  password, whether authorized by a user or not, is the user’s
                  responsibility. If a user detects any unauthorized or
                  suspected use of their user account or password, they must
                  notify Redcliffe Lifetech immediately.
                </p>
              </li>
              <li>
                <p>
                  Suppose a user provides wrong, inaccurate, or incomplete
                  information, and Redcliffe Lifetech suspects that the shared
                  information is incorrect; In that case, Redcliffe Lifetech
                  reserves all the rights to suspend or terminate the user’s
                  account at its sole discretion.
                </p>
              </li>
              <li>
                <p>
                  Users give authority to Redcliffe Lifetech and its officials
                  to collect the digital report (electronic report copy) from
                  the diagnostic center and deliver it to the user.
                </p>
              </li>
            </ul>
            <h3>Prominent Disclosure & Privacy Policy:</h3>
            <p>
              Redcliffe Lifetech App might include service pages that request
              access to the user's technical and device information, which shall
              always be dealt with per the company’s privacy policy. Agreeing to
              the privacy policy, you offer consent to the following terms and
              conditions.
            </p>
            <ul>
              <li>
                <i>
                  <p>
                    <b>
                      GPS Location from Access_Coarse_Location &
                      Access_Fine_Location:
                    </b>
                  </p>
                </i>
                <p>
                  The app requests the GPS location for an improved user
                  experience. The apps with location-based capabilities need
                  permission to send notifications and use the location of your
                  device. They will be limited if you don’t grant ‘Always’
                  location permission and permission to send notifications. The
                  ‘When in Use’ permission allows for some functionality, but
                  it’s not enough if you want to use the app when it’s not open
                  fully. Location data is helpful for healthcare applications
                  like Redcliffe Lifetech to get the home sample collection
                  precisely done, share the data of nearby collection centers,
                  pathology Lifetech, and deliver the offline reports to the
                  exact address as and when required. However, we are not
                  responsible if there is any data breach by the network or
                  service provider.
                </p>
              </li>
              <br />
              <li>
                <i>
                  <p>
                    <b>
                      Files, Images, and Videos from Read_Internal_Location or
                      Read_External_Location:
                    </b>
                  </p>
                </i>
                <p>
                  Some pages of the healthcare app might need access to
                  pictures, videos, or documents to allow you to take full
                  advantage of the functionality they provide. For example, in
                  the case of diagnostic services, granting file permissions
                  from external and internal drives might help you upload the
                  prescriptions and store the downloaded reports in your system.
                  We ensure that all your data is intact and shared as per the
                  requirements seeking your permission, but if it is a
                  third-party data breach or due to malfunction of any of the
                  unprotected applications in your phone hindering with the safe
                  and secure functioning of our application, we will not seek
                  any responsibility for the same.
                </p>
              </li>
              <br />
              <li>
                <i>
                  <p>
                    <b>Sim Serial Number From the Read_Phone State:</b>
                  </p>
                </i>
                <p>
                  To protect the persistent device identifiers (IMEI/MEID, IMSI,
                  SIM, and build serial) behind the READ_PHONE_STATE runtime
                  permission, the Redcliffe Lifetech healthcare app does not
                  invade the privacy and keeps your sim’s security intact.
                </p>
              </li>
              <br />
              <li>
                <i>
                  <p>
                    <b>SSID/BSSID from Access WI-Fi State:</b>
                  </p>
                </i>
                <p>
                  SSID/BSSID is used for management and maintenance. The app can
                  get your location by tracking SSID/BSSID while you're actively
                  connected to the Wi-Fi network. If you find it unnecessary to
                  share your location and protect your privacy, access to
                  SSID/BSSID can be covered by changing the location permission.
                  Redcliffe Lifetech’ app doesn't obtain your location without
                  consent. If you grant permission to location, it signifies you
                  agree to all our privacy policy terms and conditions.
                </p>
              </li>
              <br />
            </ul>
            <h3>Prohibited actions</h3>
            <p>The user is prohibited from the following actions:</p>
            <ul>
              <li>
                <p>
                  Breaching or attempting to breach the website or any of
                  Redcliffe Lifetech’s content integrity or security
                </p>
              </li>
              <li>
                <p>
                  Sharing or misusing any information, including (any post, job
                  requirements, information, or hyperlink) on or through the
                  website that is troublesome or competitive to the commercial
                  activities of Redcliffe Lifetech
                </p>
              </li>
              <li>
                <p>
                  Providing any false or inaccurate information on the website
                </p>
              </li>
              <li>
                <p>Any further unsolicited communication with other users</p>
              </li>
              <li>
                <p>
                  Use of any software, agent, or mechanism, like (robots or
                  intelligent agents) to access or browse the website
                </p>
              </li>
              <li>
                <p>
                  Attempting to decode, disassemble or reverse engineer any
                  specific website information or section
                </p>
              </li>
              <li>
                <p>
                  Copying any data or information available or shared by
                  Redcliffe Lifetech
                </p>
              </li>
              <li>
                <p>
                  Collecting any data without data mining, limitation scrapping,
                  or data harvesting on or concerning our services without the
                  written consent of Redcliffe Lifetech
                </p>
              </li>
              <li>
                <p>
                  Infringing any local, state, national or international law
                </p>
              </li>
              <li>
                <p>
                  Using the website or data in any manner that could interfere
                  with or harm the overall website’s functioning
                </p>
              </li>
              <li>
                <p>
                  To obtain or attention to get any sort of unauthorized access
                  to our website and services
                </p>
              </li>
              <li>
                <p>
                  To obstruct or hamper the credibility, security, or
                  performance of our services
                </p>
              </li>
              <li>
                <p>
                  To create an account for our services using unauthorized or
                  automated means
                </p>
              </li>
              <li>
                <p>
                  One is not allowed to frame, hotlink, or deep link with any of
                  the Redcliffe Lifetech' content
                </p>
              </li>
              <li>
                <p>
                  Posting anything on the website’s social media or otherwise on
                  any social platform that is unlawful, fraudulent, defamatory,
                  abusive, threatening, harassing, or infringing any third
                  party’s right, including privacy or publicity rights
                </p>
              </li>
              <li>
                <p>
                  Posting any information on the company’s social platforms or
                  any personal social account concerning Redcliffe Lifetech that
                  is defamatory, harassing, abusive, threatening, or infringing
                  the Redcliffe Lifetech' rights, including without limitation
                  intellectual property or publicity rights
                </p>
              </li>
            </ul>
            <br />
            <p>
              Redcliffe Lifetech do not entertain or support any of these
              practices and reserves all the right to remove content hampering
              its credibility or is unlawful within its sole discretion.
              Redcliffe Lifetech further holds all the rights to block or
              prohibit the user from accessing websites, social media pages, or
              web applications.
            </p>
            <h3>Booking Terms and Conditions:</h3>
            <p>
              When you confirm your booking with Redcliffe Lifetech, you agree
              to accept the terms and conditions below.
            </p>
            <ul>
              <li>
                <p>
                  I and any of my family members at home are not suffering from
                  any flu-like signs & symptoms of fever, cough, sore throat,
                  congestion, breathlessness, etc.
                </p>
              </li>
              <li>
                <p>
                  I, my family member, and anyone at home are not at risk from
                  Covid 19 in any manner.
                </p>
              </li>
              <li>
                <p>
                  I confirm that in the last 14 days, I have not traveled
                  anywhere internationally.
                </p>
              </li>
              <li>
                <p>
                  I confirm I have taken all the precautions and have not come
                  in contact with any COVID-19-positive patient during the last
                  14 days.
                </p>
              </li>
              <li>
                <p>
                  I understand Redcliffe Lifetech is committed to taking all
                  necessary safety and hygiene precautions to protect me, my
                  family members, sample collection professionals, and the
                  community. However, the company cannot be held liable in the
                  event that someone contracts COVID-19.
                </p>
              </li>
              <li>
                <p>
                  Your health or diagnostic tests will only be performed at
                  Redcliffe Lifetech, its associated partner lab nearest to you.
                </p>
              </li>
              <li>
                <p>
                  Every booking done for the COVID-19 test will be collected and
                  tested by an ICMR-approved lab partner only. Therefore, your
                  booking will be assigned to any of the nearest lab partners.
                </p>
              </li>
            </ul>
            <h3>Severability & Waiver Contact Information</h3>
            <p>
              In case any provision of this Terms of Use is found to be void or
              unenforceable, then it shall be struck and all the remaining
              provisions shall be enforced. In case of failure of either party
              to act in the event of a breach of this Agreement by the other
              shall not be deemed a waiver of such breach or a waiver of future
              breaches, except such waiver, shall be in writing and signed by
              the Party to whom the enforcement is sought.
            </p>
            <h3>We Do Not Provide Medical Advice: </h3>
            <p>
              All the information that you attain or receive from Redcliffe
              Lifetech, and its employees, contractors, partners, sponsors,
              advertisers, licensors, or otherwise on the Website is for
              informational purposes only. The information provided on this
              website is not intended as a substitute for, nor does it replace
              professional medical advice, diagnosis, or treatment. do not
              disregard, avoid or delay obtaining medical advice from a
              qualified healthcare professional because of something that you
              may have read on the site.
            </p>
            <p>
              We also recommend not using the site information for emergency
              medical needs. Your use of information provided on the website is
              solely at your own risk. nothing stated or posted on the site or
              available through any services is intended to be, and must not be
              taken to be, the practice of medicine or the provision of medical
              care. We do not recommend or endorse any specific tests,
              physicians, procedures, opinions, or other information that may
              appear on the Site. If you rely on any of the information provided
              by the Website, you do so solely at your own risk.
            </p>
            <h3>No Doctor-Patient Relationship:</h3>
            <p>
              No licensed medical professional/patient relationship is created
              by using information provided by or through the use of the website
              including, but not limited to, the find a test feature, links to
              other sites, or any assistance we may provide to help you find an
              appropriate medical professional/diagnostic center or specialist
              in any field conducting test. We make no guarantees,
              representations, or warranties, whether expressed or implied, with
              respect to professional qualifications, expertise, quality of
              work, or other information herein.
            </p>
            <p>
              Further, we do not in any way endorse any individual described
              herein. In no event shall we be liable to you or anyone else for
              any decision made or action taken by you in reliance on such
              information. There is always the potential that a diagnostic
              center may not be available when you need it. This could result in
              having to cancel appointments, which could in turn lead to
              injuries. Our website and services can not be held responsible for
              any of these potential consequences. You are strongly advised to
              do your own investigation prior to selecting a healthcare
              diagnostic center by making confirming calls to the relevant
              diagnostic center. Any kind of engagement & communications with
              the third parties including with the diagnostic center would be on
              a principal-to-principal basis in your best judgment of yourself.
            </p>
            <p>
              Our Services are provided "as is'' and without warranty of any
              kind. Specifically, neither ourselves nor our affiliates make any
              representations or warranties about the content or information
              provided or made available through our Services, their accuracy,
              completeness, or currency. Additionally, neither ourselves nor our
              affiliates warrant that our Services will be uninterrupted or
              error-free, that any defects in our Services will be corrected, or
              that our Services or the server that makes them available are free
              of viruses or other harmful components.
            </p>
            <p>
              Along with that we also do not make any warranties or
              representations regarding the use of the materials in our Services
              in terms of their correctness, accuracy, adequacy, usefulness,
              timeliness, reliability, or otherwise, in each case to the fullest
              extent permitted by applicable law. Information published or made
              available via our Services may refer to products, programs, or
              services that are not available in your region. You understand and
              acknowledge that your sole and exclusive remedy with respect to
              any defect in or dissatisfaction with our services is to cease the
              use of our Services. We at Redcliffe Lifetech hold the right to
              suspend or withdraw the whole or any part of our Services at any
              time without notice and without incurring any liability.
            </p>
            <h3>European Union (EU) privacy/data protection rights</h3>
            <ul>
              <li>
                <p>
                  EU General Data Protection Regulation (GDPR) has provided the
                  below rights to the EU residents:
                </p>
              </li>
              <li>
                <p>
                  Right to information - including contact details to the DPO,
                  the purposes for processing Personal Information and the
                  rights of the individual.
                </p>
              </li>
              <li>
                <p>
                  Right to access the Personal Information that are processed.
                </p>
              </li>
              <li>
                <p>Right to erasure ("Right to be forgotten").</p>
              </li>
              <li>
                <p>Right to rectification.</p>
              </li>
              <li>
                <p>Right to restriction of processing.</p>
              </li>
              <li>
                <p>
                  Right to data portability of the Personal Information supplied
                  to us by the EU resident.
                </p>
              </li>
              <li>
                <p>
                  Right to object (opt-out) to processing (unless otherwise we
                  have compelling legitimate grounds).
                </p>
              </li>
              <li>
                <p>
                  EU residents can exercise these rights by raising a request
                  directly at care@redcliffelabs.com or contact us at the
                  information provided in the 'Data Protection, Privacy &
                  Grievance Support' section with specific requirements.
                </p>
              </li>
            </ul>
            <h3>Data Protection, Privacy & Grievance Support</h3>
            <ul>
              <li>
                <p>
                  For any enquiry or a complaint about the how we manage and use
                  your personal information,
                </p>
              </li>
              <li>
                <p>
                  or to seek to exercise your privacy rights in regards to the
                  personal information we take care about your information
                </p>
              </li>
              <li>
                <p>
                  you may contact our Data Protection, Privacy & Grievance
                  Support team as follows:
                </p>
              </li>
            </ul>
            <ul>
              <li>
                <p>By Email : grievance@redcliffelabs.com</p>
              </li>
              <li>
                <p>By Mail : H55, Electronic City, Sec 63, Noida 201301</p>
              </li>
              <li>
                <p>Grievance Officer : Prince Wadhwa</p>
              </li>
            </ul>
            <h3>How we access your reports or data</h3>
            <ul>
              <li>
                <p>
                  In some cases, patients' reports and information is shared
                  with physicians or healthcare professionals for proper
                  diagnosis and treatment
                </p>
              </li>
              <li>
                <p>
                  Patients' report is used for billing purposes and we may also
                  share it with insurance companies, healthcare departments,
                  physicians for payment rationale. We ensure that patients'
                  privacy is protected in the process
                </p>
              </li>
              <li>
                <p>
                  We may access your information or reports to carry our
                  healthcare-related activities like performing a quality check
                  for testing and quality analyses purposes
                </p>
              </li>
            </ul>
            <h3>Links to third-party websites</h3>
            <p>
              On our website, you will come across several links to third-party
              platforms. These links may be our company, or they may appear as
              content that other users generate. These linked third-party
              platforms are not under our control and thus we are not
              accountable for their actions. Before providing your data through
              any other website, you should analyze the terms and conditions of
              that website.
            </p>
            <h3>Transfer of user data</h3>
            <p>
              We may transfer the data shared by you in the event of a transfer
              of ownership of Redcliffe Lifetech or the attainment of
              substantially all the assets of Redcliffe Lifetech related to the
              owner who collected such information, like acquisition by or a
              merger with another company. When any such thing happens,
              Redcliffe Lifetech will inform users who have provided email
              addresses.
            </p>
            <h3>Amendments to the Privacy Policy</h3>
            <p>
              Redcliffe Lifetech reserves all the rights to amend
              modifications/changes to this Privacy Policy, and any of its other
              processes regarding the treatment of data collected through the
              Website, without prior notice. Any alterations to this Privacy
              Policy will become effective upon posting the modified Privacy
              Policy on the Website.
            </p>
            <h3>Cookies Policy</h3>
            <p>
              When you use services offered by Redcliffe Lifetech, it sends
              "cookies" to your device or computer when you access the Website
              and the Services such cookies as explained here. The services use
              cookies to advance the quality of our website, build
              recommendations, and make the experiences for the users easier for
              our members. Cookies are small text file recorded on users' hard
              drive or smartphone that classifies them as inimitable users and
              comprises certain information about their specific login session
              or use of the Services.
            </p>
            <h3>Firebase - </h3>
            <p>
              Firebase provided by Google is used by RedcliffeLifetech to
              collect the data from the mobile app in order to effectively
              evaluate the use of app and app crash reports. More Information:
              Firebase Privacy Policy(link -
              https://firebase.google.com/support/privacy)
            </p>
            <h3>Moengage - </h3>
            <p>
              Moengage is used by RedcliffeLifetech to collect the data from the
              mobile app in order to effectively evaluate the use of
              app,analytics and events. More Information: Moengage  Privacy
              Policy(link - https://www.moengage.com/privacy-policy/ )
            </p>
            <h3>Appsflyer - </h3>
            <p>
              Appsflyer is used by RedcliffeLifetech to collect the data from
              the mobile app in order to effectively evaluate the use of
              app,analytics and events. More Information: Appsflyer Privacy
              Policy(link-https://www.appsflyer.com/legal/privacy-policy/)
            </p>
            <h3>Contact Us</h3>
            <p>
              You can contact us for any queries regarding our terms of service
              or privacy policy to resolve your questions. You can also submit
              your request or query regarding our terms of services or privacy
              policy at: care@redcliffelabs.com.
            </p>
            <h3>Office Address:</h3>
            <p>
              H-55, Sector 63 Road, A Block, Electronic City, Noida, Uttar
              Pradesh 201301.
            </p>
          </div>
        </div>
      </div>

      {getUserAgent(userAgent) !== "Android App" && <Footer />}
    </div>
  );
};
export default Index;
