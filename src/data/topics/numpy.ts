import type { Topic } from "@/lib/types";
import { numpyTabs } from "./numpy-tabs";

export const numpyTopic: Topic = {
  id: "numpy",
  title: "NumPy",
  short: "Numerical Python",
  description: "Arrays, broadcasting and vectorized math — the foundation under pandas, scikit-learn and every quant library.",
  icon: "Sigma",
  difficulty: "intermediate",
  estMinutes: 120,
  color: "from-sky-500 to-blue-600",
  useCases: [
    "Vectorizing slow Python loops over millions of rows",
    "Computing student grade statistics across a class matrix",
    "Running Monte Carlo simulations for pricing or risk",
    "Image processing — every image is just an ndarray",
  ],
  tabs: numpyTabs,
  interview: [
    {
      id: "n-i1",
      difficulty: "beginner",
      question: "What is the difference between a Python list and a NumPy array?",
      answer:
        "Lists store heterogeneous boxed objects and use Python-level loops for math. NumPy arrays store one fixed dtype in a contiguous C buffer, enabling vectorized operations that are 10–100× faster and use less memory.",
    },
    {
      id: "n-i2",
      difficulty: "beginner",
      question: "Explain shape vs size vs ndim.",
      answer:
        "shape is a tuple of dimensions e.g. (3, 4). ndim is the number of dimensions (len of shape) = 2. size is the total element count = 12.",
    },
    {
      id: "n-i3",
      difficulty: "intermediate",
      question: "What is broadcasting? Give the rules.",
      answer:
        "Broadcasting lets arrays of different shapes interact element-wise. Rules: compare shapes from the right; dimensions are compatible if equal or one of them is 1; missing leading dims are treated as 1. The smaller array is virtually stretched.",
    },
    {
      id: "n-i4",
      difficulty: "intermediate",
      question: "Why does arr[arr > 0] work? What is it called?",
      answer:
        "Boolean indexing. `arr > 0` returns a boolean ndarray of the same shape, then arr[mask] selects elements where mask is True. It returns a 1D array of matching elements.",
    },
    {
      id: "n-i5",
      difficulty: "intermediate",
      question: "What is the difference between np.dot, np.matmul and *?",
      answer:
        "`*` is element-wise. `np.dot` and `@`/`np.matmul` compute matrix multiplication; for 2D they're equivalent. `matmul` has slightly different broadcasting rules for >2D stacks of matrices.",
    },
    {
      id: "n-i6",
      difficulty: "advanced",
      question: "Why is reshape almost free? When is it not?",
      answer:
        "reshape returns a view when the array is contiguous in memory — no data is copied, just the stride/shape metadata changes. If the array is non-contiguous (e.g. after slicing with steps or transposing), reshape may need to copy.",
    },
  ],
};
