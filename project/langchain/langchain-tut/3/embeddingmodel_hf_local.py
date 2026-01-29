from langchain_huggingface import HuggingFaceEmbeddings


embedding = HuggingFaceEmbeddings(model_name='sentence-transformers/all-MiniLM-L6-v2')

result = embedding.embed_query("Free langchain model are awesom, rest are just nonsence!")

print(str(result))