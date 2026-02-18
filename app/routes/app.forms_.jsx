import { useLoaderData, useNavigate } from "react-router";
import { Text } from '@shopify/polaris'
import './components/Style.css'
import { useState } from "react";

export async function loader() {
    const forms = [
        {
            type: "contact",
            formId: 34581,
            formName: "Contact with file uploads",
            formFields: [
                {
                    tag: "input",
                    type: "text",
                    name: "Full Name",
                    label: "Enter your full name",
                    placeholder: null,
                    handle: "name",
                    isRequired: false
                },
                {
                    tag: "input",
                    type: "email",
                    name: "Email Address",
                    label: "Enter your email",
                    placeholder: null,
                    handle: "email",
                    isRequired: true
                },
                {
                    tag: "input",
                    type: "number",
                    name: "Phone Number",
                    label: "Enter your phone number",
                    placeholder: null,
                    handle: "phone",
                    isRequired: true
                },
                {
                    tag: "input",
                    type: "text",
                    name: "Subject",
                    label: "Enter your subject",
                    placeholder: null,
                    handle: "subject",
                    isRequired: true
                },
                {
                    tag: "input",
                    type: "file",
                    name: "Upload File",
                    label: "Attach your document",
                    placeholder: null,
                    handle: "document",
                    isRequired: true
                },
                {
                    tag: "textarea",
                    type: "text",
                    name: "Message",
                    label: "Write your query here...",
                    placeholder: null,
                    handle: "message",
                    isRequired: true
                }
            ],
            isDisabled: false,
            buttonText: "Submit"
        },
        {
            type: "contact",
            formId: 52184,
            formName: "Contact without file uploads",
            formFields: [
                {
                    tag: "input",
                    type: "text",
                    name: "Full Name",
                    label: "Enter your full name",
                    placeholder: null,
                    handle: "name",
                    isRequired: true
                },
                {
                    tag: "input",
                    type: "email",
                    name: "Email Address",
                    label: "Enter your email",
                    placeholder: null,
                    handle: "email",
                    isRequired: true
                },
                {
                    tag: "input",
                    type: "number",
                    name: "Phone Number",
                    label: "Enter your phone number",
                    placeholder: null,
                    handle: "phone",
                    isRequired: true
                },
                {
                    tag: "input",
                    type: "text",
                    name: "Subject",
                    label: "Enter your subject",
                    placeholder: null,
                    handle: "subject",
                    isRequired: true
                },
                {
                    tag: "textarea",
                    type: "text",
                    name: "Message",
                    label: "Write your query here...",
                    placeholder: null,
                    handle: "message",
                    isRequired: true
                }
            ],
            isDisabled: true,
            buttonText: "Contact"
        }
    ];
    // const forms = [];

    return forms;
}

export default function Forms(){
    const appName = "AFB";
    const navigate = useNavigate();
    const forms = useLoaderData();

    const [searchOpened, setSearchOpened] = useState(true);

    const [tabOpened, setTabOpened] = useState({
        tab_all: true,
        tab_active: false,
        tab_draft: false
    });

    const handleTabChange = (tab) => {
        setTabOpened({
            tab_all: false,
            tab_active: false,
            tab_draft: false,
            [tab]: true
        });
    };

    console.clear();
    console.log(forms);
    return(
        <s-page heading={appName+ " - Forms"}>
            <s-stack direction="inline" justifyContent="space-between" gap="base" paddingBlock="small" alignItems="center">
                <Text as="h2">Forms</Text>
                <s-button variant="primary" onClick={()=>navigate("/app/forms/create")}>Create new form</s-button>
            </s-stack>
            {forms.length? 
                <>
                    <s-section>
                        <s-stack direction="inline" justifyContent="space-between">
                            {searchOpened?
                            <s-stack direction="inline" columnGap="small" maxInlineSize="250px">
                                <s-stack direction="inline">
                                    <s-tooltip id="tab_all">All forms</s-tooltip>
                                    <s-clickable
                                    interestFor="tab_all"
                                    borderRadius="small"
                                    background={tabOpened.tab_all ? "strong" : undefined}
                                    paddingInline="base"
                                    onClick={() => handleTabChange("tab_all")}
                                    >
                                    All
                                    </s-clickable>
                                </s-stack>

                                <s-stack direction="inline">
                                    <s-tooltip id="tab_active">Active forms</s-tooltip>
                                    <s-clickable
                                    interestFor="tab_active"
                                    borderRadius="small"
                                    background={tabOpened.tab_active ? "strong" : undefined}
                                    paddingInline="base"
                                    onClick={() => handleTabChange("tab_active")}
                                    >
                                    Active
                                    </s-clickable>
                                </s-stack>

                                <s-stack direction="inline">
                                    <s-tooltip id="tab_draft">Draft forms</s-tooltip>
                                    <s-clickable
                                    interestFor="tab_draft"
                                    borderRadius="small"
                                    background={tabOpened.tab_draft ? "strong" : undefined}
                                    paddingInline="base"
                                    onClick={() => handleTabChange("tab_draft")}
                                    >
                                    Draft
                                    </s-clickable>
                                </s-stack>
                                </s-stack>
                            :
                            <div style={{flexGrow: 1, marginRight: "15px"}}>
                                <s-search-field placeholder="Search here..." />
                            </div>
                            }
                            <s-stack>
                                <s-stack direction="inline" gap="base" alignItems="center">
                                    <s-button variant="secondary" onClick={()=>{setSearchOpened(previous=>!previous)}}>
                                        {searchOpened? 
                                            <>
                                                <s-icon type="search" />
                                                <s-icon type="filter" />
                                            </>
                                        : 
                                        <s-text>Cancel</s-text>
                                        }
                                    </s-button>
                                    <s-button commandFor="filter" variant="secondary" ><s-icon type="sort" /></s-button>
                                    <s-popover id="filter">
                                        <s-stack padding="small">
                                            <s-text>Sort by</s-text>
                                        </s-stack>
                                    </s-popover>
                                </s-stack>
                            </s-stack>
                        </s-stack>
                    </s-section>
                </>
            : 
                <>
                    <s-section>
                        <s-stack direction="inline" justifyContent="center">
                            <s-box maxInlineSize="400px">
                                <s-image src="/home/home_01.jpg" alt="AFB | APP" />
                            </s-box>
                        </s-stack>
                        <s-stack direction="inline" justifyContent="center">
                            <s-box maxInlineSize="400px" paddingBlockEnd="large">
                                <s-stack direction="inline" justifyContent="center">
                                    <s-heading>Let’s create your first form</s-heading>
                                </s-stack>
                                <s-stack direction="inline" justifyContent="center">
                                    <s-text>Create online forms and publish them</s-text>
                                </s-stack>
                                <s-stack direction="inline" justifyContent="center" gap="small" paddingBlock="base">
                                    <s-button variant="secondary">Learn more</s-button>
                                    <s-button variant="primary" onClick={()=>navigate("/app/forms/create")}>Create form</s-button>
                                </s-stack>
                            </s-box>
                        </s-stack>
                    </s-section>
                </>
            }
        </s-page>
    )
}