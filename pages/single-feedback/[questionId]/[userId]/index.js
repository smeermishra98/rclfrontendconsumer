import React from 'react';
import FeedbackQuestionCard from "../../../../components/FeedbackQuestionCard";


const index = ({ ids }) => {

  return <>
    <div>
      <FeedbackQuestionCard questionId={ids.questionId} userId={ids.userId} />
    </div>

  </>
}

export default index;

export async function getServerSideProps(context) {

  return {
    props: {
      ids: context.params,
    },
  }
}