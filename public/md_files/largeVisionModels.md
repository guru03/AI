# LangChain, RAG, Large Vision Models & Stable Diffusion

<!-- ## Interview Questions & Answers -->

<!-- For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page. -->

## *Section 3 : Large Vision Models (LVMs) & Vision Transformers*

##

### Q24. What are Large Vision Models (LVMs) and how do they relate to LLMs?

Large Vision Models (LVMs) are AI systems trained on massive image datasets capable
of understanding, interpreting, and generating visual information. They are the visual
counterpart of LLMs — just as LLMs achieve general-purpose language intelligence,
LVMs aim for general-purpose visual intelligence.

The relationship: Modern LVMs are heavily inspired by LLM architecture. Just as
transformers revolutionized NLP, the self-attention mechanism from transformers was
adapted for vision — creating Vision Transformers (ViTs). Today's most powerful AI
systems (like GPT-4V, Claude Vision, Gemini) combine LLMs with vision models to
create multimodal systems that understand both text and images.

**Alternate Answer --->**  

Large Vision Models (LVMs) are AI models designed to understand and process visual information, such as images and videos.

In simple words:

LLM (Large Language Model) :Understands and generates text.
LVM (Large Vision Model) :Understands visual information, such as images and videos.
VLM (Vision-Language Model) :Combines vision and language capabilities to understand images and answer questions about them.
How they relate to LLMs:

LVMs are the visual equivalent of LLMs — just as LLMs handle language, LVMs handle images
Both use similar architecture based on transformers and self-attention mechanisms
Modern AI systems combine both LLMs and LVMs together to create multimodal models (like GPT-4V, Claude Vision, and Gemini) that can process both text and images

**Hinglish Answer --->**  

##

### Q25. What are CNNs and why did Vision Transformers (ViTs) replace them for large-scale vision tasks?

▸ CNNs (Convolutional Neural Networks): The dominant computer vision architecture
before transformers. They scan images piece by piece using convolutional filters to
detect patterns — edges, colors, shapes. Excellent for local pattern recognition.
Why ViTs replaced CNNs at scale:

▸ Local Focus Limitation: CNNs capture nearby pixel relationships through small
kernels but miss long-range dependencies in the image (e.g., relating an object in one
corner to context in another).

▸ Task-Specific Training: CNNs typically need to be retrained for each new vision task
(classification, segmentation, detection). ViTs generalize better across tasks with minimal
fine-tuning.

▸ Scaling: ViTs scale better with more data and parameters — following the same
'bigger model + more data = better performance' law that has driven LLM progress.

##

### Q26. Explain the step-by-step architecture of a Vision Transformer (ViT)

▸ Step 1 — Image Patching: The input image (e.g., 224x224 pixels) is divided into
equal-sized patches (e.g., 16x16 pixels). A 224x224 image with 16x16 patches gives
196 patches. Each patch is flattened into a 1D vector.

▸ Step 2 — Patch Embedding: Each flattened patch is projected through a learnable
linear layer into a fixed-length embedding vector — similar to how words are embedded
in NLP transformers. These are 'visual words.'

▸ Step 3 — Positional Embeddings: Learnable positional embeddings are added to
each patch embedding so the model knows where each patch is located in the original
image.

▸ Step 4 — Transformer Encoder: All patch embeddings are arranged in a sequence
and fed into a stack of Transformer Encoder layers. Multi-Head Self-Attention allows
each patch to attend to all other patches, capturing global image context.

▸ Step 5 — CLS Token & MLP Head: A special classification token (CLS) is prepended
to the sequence. After transformer processing, the CLS token's output is passed through
an MLP (classification head) to produce the final prediction.

##

### Q27. What is CLIP and why is it a foundational model in modern multimodal AI?

CLIP (Contrastive Language-Image Pre-training) is a foundational model developed by
OpenAI that learns to align images and text in a shared embedding space. It is trained
on 400 million image-text pairs from the internet using contrastive learning — the model
learns that an image of a dog and the text 'a photo of a dog' should have similar vector
representations.

Why it's foundational:

▸ Zero-shot Classification: CLIP can classify images into categories it has never been
explicitly trained on, just by comparing image embeddings to text description
embeddings.

▸ Bridge between Vision and Language: CLIP's text encoder is used in Stable Diffusion
as the component that understands what text prompts mean for image generation.

▸ Universal Visual Feature Extractor: CLIP features are used as a backbone in many
downstream vision models and multimodal systems.

##

### Q28. Name and explain 4 major Large Vision Models and their specific capabilities

▸ CLIP (OpenAI): Aligns images and text for zero-shot classification and multimodal
search. Powers Stable Diffusion's text understanding.

▸ SAM — Segment Anything Model (Meta AI): Zero-shot image segmentation. Can
segment any object in any image with a click, box, or text prompt — without task-specific
training.

▸ GPT-4V / GPT-4o (OpenAI): Multimodal reasoning — takes images and text as
combined input, enabling tasks like document understanding, chart reading, visual Q&A,
and image description.

▸ DINOv2 (Meta AI): Self-supervised visual feature learning without labeled data.
Produces high-quality visual representations useful for downstream tasks like
classification and segmentation.

##

### Q29. What is the self-attention mechanism in ViTs, and how does it enable better image understanding than CNNs?

Multi-Head Self-Attention in ViTs allows every patch in an image to attend to (compute
relationships with) every other patch simultaneously. This is fundamentally different from
CNNs where each convolutional filter only sees a local neighborhood of pixels.

Why this matters for image understanding:

▸ Global Context: A ViT processing a photo of a person can relate the face patch to the
clothing patch to the background patch — understanding the full scene holistically.

▸ Long-Range Dependencies: CNNs would need many stacked layers to 'see' across
the full image; ViTs do it in a single attention operation.

▸ Flexible Attention Patterns: Different attention heads learn different relationships —
one head might focus on texture, another on edges, another on object co-occurrences.

##

### Q30. How are Large Vision Models being applied in industry today? Give 3 concrete examples

▸ Medical Imaging (Healthcare): LVMs analyze radiology scans, pathology slides, and
fundus images to assist in early disease detection. Models trained on millions of medical
images can identify anomalies that may be missed by human radiologists during
high-volume screenings.

▸ Quality Control (Manufacturing): LVMs deployed on factory production lines
automatically inspect products for defects — scratches, misalignments, cracks — at
speeds and accuracies unachievable by human inspection.

▸ Document Intelligence (Enterprise): LVMs like Florence-2 and GPT-4V extract
structured information from unstructured document images — invoices, ID cards,
contracts — enabling automated document processing workflows.

##

### Q31. What is the difference between image classification, object detection, and image segmentation?

▸ Image Classification: Assigns a single label to an entire image. Output: 'This image
contains a cat.' Use case: content moderation, product categorization.

▸ Object Detection: Identifies and localizes multiple objects in an image by drawing
bounding boxes. Output: 'Cat at coordinates (x1,y1,x2,y2), Dog at (x3,y3,x4,y4).' Use
case: autonomous vehicles, security surveillance.

▸ Image Segmentation: Assigns a class label to every individual pixel in the image.
Output: A mask where each pixel is colored by its category (person, road, sky, car). Use
case: medical imaging, AR/VR, autonomous driving (pixel-precise scene understanding).
