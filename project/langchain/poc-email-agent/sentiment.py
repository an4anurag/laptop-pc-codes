from langchain_huggingface import ChatHuggingFace, HuggingFaceEndpoint, HuggingFacePipeline
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser, PydanticOutputParser
from pydantic import BaseModel, Field
from typing import Optional, Literal
from dotenv import load_dotenv
import os

load_dotenv()


# os.environ['HF_HOME'] = "D:/software/huggingface"

# llm = HuggingFacePipeline.from_model_id(
#     model_id='TinyLlama/TinyLlama-1.1B-Chat-v1.0',
#     task='text-generation',
#     pipeline_kwargs=dict(
#         temperature=0
#     )
# )

llm = HuggingFaceEndpoint(
    repo_id='google/gemma-2-2b-it',
    task='text-generation'
)
model = ChatHuggingFace(llm=llm)

class Review(BaseModel):
    summary: str = Field(description="A brief summary of the review")
    sentiment: Literal["positive", "negative", "neutral"] = Field(description="Return sentiment of the review either negative, positive or neutral")
    name: Optional[str] = Field(default=None, description="Write the name of the reviewer")


# structured_model = model.with_structured_output(Review)
parser = PydanticOutputParser(pydantic_object=Review)

def classify_email_sentiment(email_text: str):
    prompt = PromptTemplate(
        template="""
            You are a sentiment analysis assistant.

            Analyze the email below and respond **only with valid JSON** as per the format instructions below.
            DO NOT add explanations or extra text.

            Email:
            {email_text}

            {format_instructions}
            """,
    input_variables=["email_text"],
    partial_variables={"format_instructions": parser.get_format_instructions()}
    )
    # parser = StrOutputParser(Review)
    chain = prompt | model | parser
    return chain.invoke({"email_text": email_text})

result = classify_email_sentiment("""
                Dear Support Team,
                I'm writing to express my deep frustration with the service I’ve received. I’ve contacted your team multiple times about a recurring issue, and not only has it not been resolved, but I haven’t received a proper response in over a week.
                This is extremely unprofessional and disappointing. If this is how you treat your customers, I will have no choice but to consider switching to another provider.
                Please escalate this matter to someone who can actually help.
                Regards,
                Anu
                    """)


print(result.sentiment)