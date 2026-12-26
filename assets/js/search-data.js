// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "stay tuned..",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-cdc-tutorial",
          title: "cdc tutorial",
          description: "Learning and Control Beyond Linearity: Towards a Non-asymptotic Theory for Bilinear Systems. A tutorial session at IEEE CDC 2026.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cdc-tutorial-2026/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses that I taught or worked as a Teaching Assistant.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-people",
          title: "people",
          description: "members of the lab or group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/CV_YS.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-certainty-equivalent-quadratic-control-for-markov-jump-systems-joint-work-with-z-du-d-a-tarzanagh-l-balzano-n-ozay-and-s-oymak-is-accepted-to-acc-2022-paper",
          title: '“Certainty Equivalent Quadratic Control for Markov Jump Systems” joint work with Z. Du,...',
          description: "",
          section: "News",},{id: "news-data-driven-control-of-markov-jump-systems-sample-complexity-and-regret-bounds-joint-work-with-z-du-d-a-tarzanagh-l-balzano-n-ozay-and-s-oymak-is-accepted-to-acc-2022-paper",
          title: '“Data-Driven Control of Markov Jump Systems: Sample Complexity and Regret Bounds” joint work...',
          description: "",
          section: "News",},{id: "news-non-asymptotic-and-accurate-learning-of-nonlinear-dynamical-systems-joint-work-with-s-oymak-is-accepted-to-jmlr-paper",
          title: '“Non-asymptotic and Accurate Learning of Nonlinear Dynamical Systems” joint work with S. Oymak...',
          description: "",
          section: "News",},{id: "news-finite-sample-identification-of-bilinear-dynamical-systems-joint-work-with-s-oymak-and-n-ozay-is-accepted-to-cdc-2022-paper",
          title: '“Finite Sample Identification of Bilinear Dynamical Systems” joint work with S. Oymak, and...',
          description: "",
          section: "News",},{id: "news-attended-the-40th-southern-california-control-workshop-at-caltech-and-gave-a-talk-on-finite-sample-identification-of-bilinear-dynamical-systems-joint-work-with-s-oymak-and-n-ozay-paper",
          title: 'Attended the 40th Southern California Control Workshop at Caltech, and gave a talk...',
          description: "",
          section: "News",},{id: "news-i-have-successfully-defended-my-phd-dissertation-titled-the-sample-complexity-of-learning-dynamical-systems-i-am-extremely-grateful-to-my-advisor-prof-samet-oymak-my-collaborators-prof-necmiye-ozay-and-prof-laura-balzano-and-my-thesis-committee-members-prof-amit-k-roy-chowdhury-and-prof-fabio-pasqualetti-thesis",
          title: 'I have successfully defended my PhD dissertation, titled “The Sample Complexity of Learning...',
          description: "",
          section: "News",},{id: "news-i-have-joinded-the-department-of-computer-science-at-cornell-as-a-postdoctoral-associate-starting-fall-2023-i-am-very-fortunate-to-be-working-with-prof-sarah-dean-at-cornell-and-collaborating-closely-with-prof-maryam-fazel-at-uw-seattle",
          title: 'I have joinded the Department of Computer Science at Cornell as a postdoctoral...',
          description: "",
          section: "News",},{id: "news-random-features-approximation-for-control-affine-systems-joint-work-with-k-kazemian-and-s-dean-is-accepted-to-l4dc-2024-paper-github",
          title: '“Random Features Approximation for Control-Affine Systems” joint work with K. Kazemian, and S....',
          description: "",
          section: "News",},{id: "news-attended-the-northeast-systems-and-control-workshop-at-university-of-pennsylvania-and-presented-a-poster-on-learning-linear-dynamics-from-bilinear-observations-joint-work-with-y-jedra-and-s-dean-paper",
          title: 'Attended the Northeast Systems and Control Workshop at University of Pennsylvania, and presented...',
          description: "",
          section: "News",},{id: "news-attended-the-princeton-workshop-on-optimization-learning-and-control-at-princeton-university-and-presented-a-poster-on-learning-linear-dynamics-from-bilinear-observations-joint-work-with-y-jedra-and-s-dean-paper",
          title: 'Attended the Princeton Workshop on Optimization, Learning, and Control at Princeton University, and...',
          description: "",
          section: "News",},{id: "news-learning-linear-dynamics-from-bilinear-observations-joint-work-with-y-jedra-and-s-dean-is-accepted-to-acc-2025-paper",
          title: '“Learning Linear Dynamics from Bilinear Observations” joint work with Y. Jedra, and S....',
          description: "",
          section: "News",},{id: "news-oral-a-case-study-of-low-ranked-self-expressive-structures-in-neural-network-representations-joint-work-with-u-saini-w-shiao-y-dahiya-s-oymak-and-e-papalexakis-is-accepted-to-cpal-2025-paper",
          title: '[ Oral! ] “A Case Study of Low Ranked Self-Expressive Structures in Neural...',
          description: "",
          section: "News",},{id: "news-oral-best-paper-award-nominee-finite-sample-identification-of-partially-observed-bilinear-dynamical-systems-joint-work-with-y-jedra-m-fazel-and-s-dean-is-accepted-to-l4dc-2025-paper",
          title: '[ Oral! + Best paper award nominee! ] “Finite Sample Identification of Partially...',
          description: "",
          section: "News",},{id: "news-sub-optimality-of-the-separation-principle-for-quadratic-control-from-bilinear-observations-joint-work-with-s-choi-y-jedra-m-fazel-and-s-dean-is-accepted-to-cdc-2025-paper",
          title: '“Sub-optimality of the Separation Principle for Quadratic Control from Bilinear Observations” joint work...',
          description: "",
          section: "News",},{id: "news-attended-the-2025-summer-workshop-on-theoretical-foundations-of-applied-ai-at-uw-seattle-hosted-by-ifds-and-presented-a-poster-on-finite-sample-identification-of-partially-observed-bilinear-dynamical-systems-joint-work-with-y-jedra-m-fazel-and-s-dean-paper",
          title: 'Attended the 2025 Summer Workshop on Theoretical Foundations of Applied AI at UW...',
          description: "",
          section: "News",},{id: "news-new-pre-trained-large-language-models-learn-to-predict-hidden-markov-models-in-context-joint-work-with-y-dai-z-gao-s-dean-and-j-sun-is-accepted-to-neurips-2025-paper-github",
          title: '[ New! ] “Pre-trained Large Language Models Learn to Predict Hidden Markov Models...',
          description: "",
          section: "News",},{id: "news-new-i-am-serving-as-an-area-chair-for-icml-2026",
          title: '[ New! ] I am serving as an Area Chair for ICML 2026!....',
          description: "",
          section: "News",},{id: "news-new-explore-then-commit-for-nonstationary-linear-bandits-with-latent-dynamics-joint-work-with-s-choi-y-jedra-m-fazel-and-s-dean-is-accepted-to-aistats-2026-paper-github",
          title: '[ New! ] “Explore-then-Commit for Nonstationary Linear Bandits with Latent Dynamics” joint work...',
          description: "",
          section: "News",},{id: "news-new-i-am-serving-as-an-area-chair-for-neurips-2026",
          title: '[ New! ] I am serving as an Area Chair for NeurIPS 2026!....',
          description: "",
          section: "News",},{id: "news-new-preprint-dual-control-of-linear-systems-from-bilinear-observations-with-belief-space-model-predictive-control-joint-work-with-d-cao-b-du-a-lowitt-s-choi-and-s-dean-is-now-available-online-paper-github",
          title: '[ New Preprint! ] “Dual Control of Linear Systems from Bilinear Observations with...',
          description: "",
          section: "News",},{id: "news-new-two-layer-linear-auto-regressive-models-estimate-latent-states-joint-work-with-s-choi-l-zhang-y-jedra-m-fazel-and-s-dean-is-accepted-to-icml-2026-paper-github",
          title: '[ New! ] “Two-Layer Linear Auto-Regressive Models Estimate Latent States” joint work with...',
          description: "",
          section: "News",},{id: "news-attended-the-northeast-systems-and-control-workshop-at-princeton-university-and-gave-a-talk-on-two-layer-linear-auto-regressive-models-estimate-latent-states-joint-work-with-s-choi-l-zhang-y-jedra-m-fazel-and-s-dean-paper",
          title: 'Attended the Northeast Systems and Control Workshop at Princeton University, and gave a...',
          description: "",
          section: "News",},{id: "news-attended-the-workshop-on-new-directions-in-reinforcement-learning-and-control-organized-by-the-nsf-institute-for-mathematical-and-statistical-innovation-imsi-at-the-university-of-chicago-and-presented-a-poster-on-two-layer-linear-auto-regressive-models-estimate-latent-states-joint-work-with-s-choi-l-zhang-y-jedra-m-fazel-and-s-dean-paper",
          title: 'Attended the Workshop on New Directions in Reinforcement Learning and Control, organized by...',
          description: "",
          section: "News",},{id: "news-new-preprint-extracting-algorithms-in-pre-trained-llms-a-case-on-hidden-markov-models-joint-work-with-y-dai-z-gao-s-dean-and-j-sun-is-now-available-online-paper-github",
          title: '[ New Preprint! ] “Extracting Algorithms in Pre-trained LLMs: A Case on Hidden...',
          description: "",
          section: "News",},{id: "news-new-i-am-serving-as-an-area-chair-for-iclr-2027",
          title: '[ New! ] I am serving as an Area Chair for ICLR 2027!....',
          description: "",
          section: "News",},{id: "news-new-organizing-a-tutorial-on-learning-and-control-beyond-linearity-towards-a-non-asymptotic-theory-for-bilinear-systems-jointly-with-y-jedra-r-strässer-f-allgöwer-m-fazel-and-s-dean-at-cdc-2026-paper-website",
          title: '[ New! ] Organizing a tutorial on “Learning and Control Beyond Linearity: Towards...',
          description: "",
          section: "News",},{id: "news-new-i-am-serving-as-an-area-chair-for-icml-2027",
          title: '[ New! ] I am serving as an Area Chair for ICML 2027!....',
          description: "",
          section: "News",},{id: "news-new-preprint-performance-gaps-between-open-loop-certainty-equivalent-and-optimal-control-under-action-dependent-observations-joint-work-with-l-zhang-s-choi-y-jedra-s-dean-and-m-fazel-is-now-available-online-paper",
          title: '[ New Preprint! ] “Performance Gaps Between Open-Loop, Certainty-Equivalent, and Optimal Control Under...',
          description: "",
          section: "News",},{id: "news-attended-the-2026-informs-annual-meeting-in-san-francisco-and-gave-a-talk-on-latent-state-representation-learning-in-auto-regressive-models-joint-work-with-s-choi-l-zhang-y-dai-z-gao-y-jedra-j-j-sun-m-fazel-and-s-dean-slides",
          title: 'Attended the 2026 INFORMS Annual Meeting in San Francisco, and gave a talk...',
          description: "",
          section: "News",},{id: "news-new-presenting-a-poster-on-learning-dynamics-and-world-models-for-prediction-planning-and-control-at-cdc-2026-poster",
          title: '[ New! ] Presenting a poster on “Learning Dynamics and World Models for...',
          description: "",
          section: "News",},{id: "news-new-what-algorithms-do-pre-trained-llms-use-for-hmm-prediction-joint-work-with-y-dai-z-gao-j-j-sun-and-s-dean-is-accepted-to-iclr-2027-paper",
          title: '[ New! ] “What Algorithms Do Pre-trained LLMs Use for HMM Prediction?” joint...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_YS.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%73%61%74%74%61%72@%63%6F%72%6E%65%6C%6C.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/yahya-sattar", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yahya-sattar-08326bba", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=fqgk10cAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
